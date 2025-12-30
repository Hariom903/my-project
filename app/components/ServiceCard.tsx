interface ServiceCardProps {
title: string
}


export const ServiceCard: React.FC<ServiceCardProps> = ({ title }) => {
return (
<div className="bg-white p-6 rounded-2xl shadow">
<h4 className="font-semibold mb-2">{title}</h4>
<p className="text-sm text-gray-600">Easy & secure management</p>
</div>
)
}