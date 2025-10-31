const LoadingSpinner = () => (
  <div className="min-h-screen flex items-center justify-center bg-white">
    <div className="text-center">
      <div className="inline-block animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mb-4" />
      <p className="text-gray-600 text-lg">جاري التحميل...</p>
    </div>
  </div>
)

export default LoadingSpinner
