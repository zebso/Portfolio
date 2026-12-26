import Image from "next/image";

type ProjectImageProps = {
  title: string;
  status: string;
  previewLabel: string;
  illustration?: { src: string; alt: string };
};

export function ProjectImage({
  title,
  status,
  previewLabel,
  illustration
}: ProjectImageProps) {
  if (illustration) {
    return (
      <Image unoptimized src={illustration.src} alt={illustration.alt} width={720} height={360} className="projectIllustration" />
    );
  }

  return (
    <div className="projectImage" aria-label={`${title} ${previewLabel}`}>
      <div className="projectImageTop">
        <span />
        <span />
        <span />
      </div>
      <div className="projectImageBody">
        <p>{title}</p>
        <span>{status}</span>
      </div>
    </div>
  );
}
