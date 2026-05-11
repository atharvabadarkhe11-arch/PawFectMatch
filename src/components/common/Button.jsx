export default function Button({ children, className = '', ...props }) {
  return (
    <button
      className={`bg-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-purple-700 transition ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}