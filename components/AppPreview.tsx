import AppPhoneMedia from './AppPhoneMedia';

export default function AppPreview({
  title,
  poster,
  videoUrl,
  icon,
}: {
  title: string;
  poster: string;
  videoUrl?: string;
  icon?: string;
}) {
  return (
    <div className="phone-bezel phone-bezel-lg mx-auto">
      <div className="phone-notch" aria-hidden="true" />
      <div className="phone-screen">
        <AppPhoneMedia title={title} poster={poster} videoUrl={videoUrl} icon={icon} showSoon />
      </div>
    </div>
  );
}
