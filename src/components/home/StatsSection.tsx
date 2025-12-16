const stats = [
  { label: 'Active Students', value: '10k+' },
  { label: 'Expert Instructors', value: '50+' },
  { label: 'Courses', value: '120+' },
  { label: 'Success Rate', value: '95%' },
];

const StatsSection = () => {
  return (
    <section className="py-10 bg-primary/5 border-y border-primary/10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
