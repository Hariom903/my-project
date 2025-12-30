export const Contact: React.FC = () => {
return (
<section id="contact" className="bg-green-600 text-white py-16 text-center">
<h3 className="text-2xl font-bold mb-4">Contact Us</h3>
<div className="max-w-md mx-auto grid gap-4">
<input
type="text"
placeholder="Your Name"
className="p-3 rounded text-black"
/>
<input
type="tel"
placeholder="Mobile Number"
className="p-3 rounded text-black"
/>
<button className="bg-white text-green-600 py-3 rounded-xl font-semibold">
Send
</button>
</div>
</section>
)
}