export default function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-white">
      <div className="px-6 py-8">
        <div className="flex flex-col items-center justify-center gap-4 text-center">
          <p className="text-lg font-semibold tracking-tight text-gray-900">Nara</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="#ios"
              className="rounded-full border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:border-gray-300 hover:text-gray-900"
            >
              iOS App Store
            </a>
            <a
              href="#android"
              className="rounded-full bg-gray-900 px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              Google Play
            </a>
          </div>
          <p className="text-xs text-gray-400">
            Nara Technologies Inc. 2026 - NARA+
          </p>
        </div>
      </div>
    </footer>
  );
}
