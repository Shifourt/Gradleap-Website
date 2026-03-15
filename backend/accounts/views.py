from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.authtoken.models import Token
from django.contrib.auth import authenticate, login as django_login, logout as django_logout
from django.contrib.auth.models import User
from .models import UserProfile, OTPRecord
from .serializers import (
    RegisterSerializer, OTPSerializer, LoginSerializer,
    UserSerializer, ProfileUpdateSerializer
)

class RegisterView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = RegisterSerializer(data=request.data)
        if serializer.is_valid():
            username = serializer.validated_data['username']
            name = serializer.validated_data['name']
            email = serializer.validated_data['email']
            password = serializer.validated_data['password']

            # Check if user exists by username
            user_by_username = User.objects.filter(username=username).first()
            if user_by_username:
                if user_by_username.is_active:
                    return Response({"detail": "Username already exists."}, status=status.HTTP_400_BAD_REQUEST)
                # If inactive, we'll allow "re-registering" to trigger OTP and update info
                user = user_by_username
                user.email = email
                user.set_password(password)
                user.save()
                
                profile, _ = UserProfile.objects.get_or_create(user=user)
                profile.name = name
                profile.save()
            else:
                # Check if user exists by email
                user_by_email = User.objects.filter(email=email).first()
                if user_by_email:
                    if user_by_email.is_active:
                        return Response({"detail": "Email already exists."}, status=status.HTTP_400_BAD_REQUEST)
                    # If inactive, allow re-registering
                    user = user_by_email
                    user.username = username
                    user.set_password(password)
                    user.save()
                    
                    profile, _ = UserProfile.objects.get_or_create(user=user)
                    profile.name = name
                    profile.save()
                else:
                    # New user creation
                    user = User.objects.create_user(username=username, email=email, password=password, is_active=False)
                    UserProfile.objects.create(user=user, name=name, is_verified=False)

            # Generate/Refresh OTP
            otp_record, created = OTPRecord.objects.get_or_create(user=user)
            code = otp_record.generate_otp()
            print(f"--- OTP for {username} is: {code} ---")
            
            return Response({"detail": "Registration successful. Please verify OTP."}, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class VerifyOTPView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = OTPSerializer(data=request.data)
        if serializer.is_valid():
            username = serializer.validated_data['username']
            otp = serializer.validated_data['otp']

            try:
                user = User.objects.get(username=username)
                otp_record = OTPRecord.objects.get(user=user)
            except (User.DoesNotExist, OTPRecord.DoesNotExist):
                # Try finding by email if username not found
                user = User.objects.filter(email=username).first()
                if user:
                    try:
                        otp_record = OTPRecord.objects.get(user=user)
                    except OTPRecord.DoesNotExist:
                        return Response({"detail": "Invalid user or OTP record."}, status=status.HTTP_400_BAD_REQUEST)
                else:
                    return Response({"detail": "Invalid user or OTP record."}, status=status.HTTP_400_BAD_REQUEST)

            if otp_record.otp == otp:
                user.is_active = True
                user.save()
                
                profile, _ = UserProfile.objects.get_or_create(user=user)
                profile.is_verified = True
                profile.save()

                otp_record.delete()
                
                token, _ = Token.objects.get_or_create(user=user)
                return Response({
                    "token": token.key,
                    "user": UserSerializer(user).data
                }, status=status.HTTP_200_OK)
            else:
                return Response({"detail": "Invalid OTP."}, status=status.HTTP_400_BAD_REQUEST)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class ResendOTPView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        username = request.data.get('username')
        if not username:
            return Response({"detail": "Username or email is required."}, status=status.HTTP_400_BAD_REQUEST)
            
        user = User.objects.filter(username=username).first() or User.objects.filter(email=username).first()
        
        if user:
            if user.is_active:
                 return Response({"detail": "User is already verified."}, status=status.HTTP_400_BAD_REQUEST)
                 
            otp_record, created = OTPRecord.objects.get_or_create(user=user)
            code = otp_record.generate_otp()
            print(f"--- Resent OTP for {user.username} is: {code} ---")
            return Response({"detail": "OTP resent successfully."}, status=status.HTTP_200_OK)
        return Response({"detail": "User not found."}, status=status.HTTP_400_BAD_REQUEST)

class LoginView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = LoginSerializer(data=request.data)
        if serializer.is_valid():
            username = serializer.validated_data['username']
            password = serializer.validated_data['password']

            # Find user by username OR email
            user_obj = User.objects.filter(username=username).first() or User.objects.filter(email=username).first()

            if user_obj:
                # Check password
                if not user_obj.check_password(password):
                    return Response({"detail": "Invalid credentials."}, status=status.HTTP_401_UNAUTHORIZED)
                
                # Check if active
                if not user_obj.is_active:
                    # Auto-resend OTP on login attempt for unverified accounts
                    otp_record, _ = OTPRecord.objects.get_or_create(user=user_obj)
                    code = otp_record.generate_otp()
                    print(f"--- Login attempt: Account unverified. Sent new OTP for {user_obj.username}: {code} ---")
                    
                    return Response({
                        "detail": {
                            "is_active": False, 
                            "message": "Account not verified. A new OTP has been sent.",
                            "username": user_obj.username # Pass back the canonical username for OTP verification
                        }
                    }, status=status.HTTP_400_BAD_REQUEST)

                # Authenticate (Token creation)
                token, _ = Token.objects.get_or_create(user=user_obj)
                return Response({
                    "token": token.key,
                    "user": UserSerializer(user_obj).data
                }, status=status.HTTP_200_OK)
            
            return Response({"detail": "Invalid credentials."}, status=status.HTTP_401_UNAUTHORIZED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class LogoutView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        try:
            request.user.auth_token.delete()
        except:
            pass
        return Response({"detail": "Successfully logged out."}, status=status.HTTP_200_OK)

class TokenValidatorView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        # Return full user data to keep frontend state in sync
        return Response(UserSerializer(request.user).data, status=status.HTTP_200_OK)

class ProfileUpdateView(APIView):
    permission_classes = [IsAuthenticated]

    def patch(self, request):
        profile = request.user.profile
        serializer = ProfileUpdateSerializer(profile, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(UserSerializer(request.user).data, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
