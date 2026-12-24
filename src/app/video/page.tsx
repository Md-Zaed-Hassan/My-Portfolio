// FILE: src/app/video/page.tsx

import GradientTitle from '../../components/GradientTitle';
import { pageMetadata } from "@/lib/seo";

export const metadata = {
  ...pageMetadata("/video", "Video Editing", "Video editing portfolio of Md. Zaed Hassan."),
  robots: { index: false, follow: true },
};

export default function VideoPage() {
  return (
    <main id="main-content" className="flex flex-col items-center p-8 min-h-screen text-gray-900 dark:text-gray-100">
      <GradientTitle>
        Video Editor Portfolio
      </GradientTitle>
      <p className="mt-4 text-xl sm:text-2xl text-gray-400 text-center">
        Videos and showreels coming soon...
      </p>
    </main>
  );
}
