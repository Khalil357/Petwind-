export default function Footer() {
  return (
    <footer className="w-full bg-black border-t border-yellow-400/20 px-6 md:px-12 lg:px-24 py-8 text-center">
      <div className="max-w-6xl mx-auto">
        <div className="text-2xl font-black mb-4">
          <span className="text-white">Py</span>
          <span className="text-yellow-400">Data</span>
          <span className="text-white ml-1">Tanzania</span>
        </div>
        <p className="text-gray-400 mb-4">
          Empowering Tanzania's data community through collaboration, education, and open-source innovation
        </p>
        <div className="border-t border-yellow-400/20 pt-4 text-gray-500">
          © 2025 PyData Tanzania. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
