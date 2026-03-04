import { StudentCard } from "@/components/StudentCard";
import { student as studentMock } from "@/mock/mockData";

type StudentCardTemplateProps = {
  isFlipped?: boolean;
  onFlipChange?: (flipped: boolean) => void;
};

export function StudentCardTemplate({
  isFlipped,
  onFlipChange,
}: StudentCardTemplateProps) {
  return (
    <StudentCard
      student={{
        name: studentMock.name,
        course: studentMock.course,
        enrollment: studentMock.enrollment,
        validity: studentMock.validity,
        photoUrl: studentMock.photoUrl,
      }}
      isFlipped={isFlipped}
      onFlipChange={onFlipChange}
    />
  );
}

