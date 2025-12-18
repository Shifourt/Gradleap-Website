import { useParams } from "react-router-dom";
import { useState } from "react";
import { MOCK_COURSE_CONTENT } from "../../utils/constants";
import { PlayCircle, CheckCircle } from "lucide-react";
import VideoPlayer from "../../components/VideoPlayer";

const CourseClasses = () => {
  const { slug } = useParams<{ slug: string }>();

  const courseContent = slug
    ? MOCK_COURSE_CONTENT[slug]
    : null;

  if (!courseContent) {
    return <div className="p-6">Course content not found</div>;
  }

  // 🎯 Default: first lesson
  const firstLesson =
    courseContent.sections[0]?.lessons[0];

  const [activeLesson, setActiveLesson] =
    useState(firstLesson);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 p-6">
      
      {/* 🎥 Video Player */}
        <div className="lg:col-span-3 card p-4">
        <div className="aspect-video bg-black rounded-lg overflow-hidden">
            {activeLesson ? (
            <VideoPlayer videoUrl={activeLesson.videoUrl} />
            ) : (
            <div className="flex items-center justify-center h-full text-white">
                Select a lesson to play
            </div>
            )}
        </div>

        {activeLesson && (
            <h2 className="mt-4 text-lg font-semibold">
            {activeLesson.title}
            </h2>
        )}
        </div>

      {/* 📚 Lesson Sidebar */}
      <div className="card p-4 space-y-4">
        {courseContent.sections.map((section: any) => (
          <div key={section.id}>
            <h4 className="font-semibold mb-2">
              {section.title}
            </h4>

            <ul className="space-y-2">
              {section.lessons.map((lesson: any) => {
                const isActive =
                  activeLesson?.id === lesson.id;

                return (
                  <li
                    key={lesson.id}
                    onClick={() => setActiveLesson(lesson)}
                    className={`flex items-center gap-2 text-sm cursor-pointer rounded-md px-2 py-1
                      ${
                        isActive
                          ? "bg-primary/10 text-primary"
                          : "hover:bg-muted"
                      }`}
                  >
                    {lesson.isCompleted ? (
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    ) : (
                      <PlayCircle className="w-4 h-4" />
                    )}

                    <span className="flex-1">
                      {lesson.title}
                    </span>
                    <span className="text-muted">
                      {lesson.duration}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CourseClasses;
