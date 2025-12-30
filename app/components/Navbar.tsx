export const Navbar: React.FC = () => {
return (
<header className="bg-white shadow sticky top-0 z-50">
<div className="max-w-7xl mx-auto flex justify-between items-center p-4">
<h1 className="text-xl font-bold text-green-600">Doodh Dairy</h1>
<nav className="space-x-4 text-sm">
<a href="#home">Home</a>
<a href="#about">About</a>
<a href="#services">Services</a>
<a href="#feedback">Feedback</a>
<a href="#contact">Contact</a>
</nav>
</div>
</header>
)
}