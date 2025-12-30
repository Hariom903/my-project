import { ServiceCard } from './ServiceCard'


export const Services: React.FC = () => {
const services: string[] = [
'User Panel',
'Admin Panel',
'Milk Calculation',
'Payment Reports',
'Secure Records',
]


return (
<section id="services" className="bg-gray-50 py-16">
<div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-6">
{services.map((service, index) => (
<ServiceCard key={index} title={service} />
))}
</div>
</section>
)
}