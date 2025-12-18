import { useParams } from "react-router-dom";
import { useState } from "react";
import { MOCK_LIVE_COURSE_CONTENT } from "../../utils/constants";
import VideoPlayer from "../../components/VideoPlayer";
import { PlayCircle } from "lucide-react";

const LiveCourseClasses = () => {
  const { slug } = useParams<{ slug: string }>();

  const liveContent = slug
    ? MOCK_LIVE_COURSE_CONTENT[slug]
    : null;

  if (!liveContent) {
    return <div className="p-6">Recorded sessions not found</div>;
  }

  const [activeSession, setActiveSession] = useState(
    liveContent.sessions[0]
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 p-6">

      {/* Video Player */}
      <div className="lg:col-span-3 card p-4">
        <div className="aspect-video bg-black rounded-lg overflow-hidden">
          <VideoPlayer videoUrl={activeSession.videoUrl} />
        </div>

        <h2 className="mt-4 font-semibold text-lg">
          {activeSession.title}
        </h2>
      </div>

      {/* Session List */}
      <div className="card p-4 space-y-3">
        <h4 className="font-semibold mb-2">
          Recorded Sessions
        </h4>

        {liveContent.sessions.map((session: any) => (
          <div
            key={session.id}
            onClick={() => setActiveSession(session)}
            className={`flex items-center gap-2 text-sm cursor-pointer rounded-md px-2 py-2
              ${
                activeSession.id === session.id
                  ? "bg-primary/10 text-primary"
                  : "hover:bg-muted"
              }`}
          >
            <PlayCircle className="w-4 h-4" />
            <span className="flex-1">{session.title}</span>
            <span className="text-muted">
              {session.duration}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LiveCourseClasses;
