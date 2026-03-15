type ServiceCardProps = {
  title: string;
  description: string;
  icon?: React.ReactNode;
};

export function ServiceCard({ title, description, icon }: ServiceCardProps) {
  return (
    <article className="border-l-4 border-emerald-600 bg-gray-50 py-5 pl-5 pr-4 sm:pl-6 sm:pr-5 rounded-r-lg">
      {icon && (
        <div className="mb-4 text-emerald-600 [&_svg]:w-8 [&_svg]:h-8">
          {icon}
        </div>
      )}
      <h3 className="text-lg font-semibold text-gray-900">
        {title}
      </h3>
      <p className="mt-2 text-gray-600 text-sm leading-relaxed">
        {description}
      </p>
    </article>
  );
}
