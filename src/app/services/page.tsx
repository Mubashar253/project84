export default function ServicesPage() {
  const services = [
    {
      title: "🤖 AI Chatbots",
      description:
        "Custom conversational agents to automate support, sales, and engagement.",
    },
    {
      title: "📈 Predictive Analytics",
      description:
        "Turn your data into actionable insights using advanced machine learning models.",
    },
    {
      title: "🌐 AI SaaS Platforms",
      description:
        "We build full AI-powered SaaS platforms with real-time processing and dashboards.",
    },
    {
      title: "🧠 Computer Vision",
      description:
        "Face recognition, object detection, and more using cutting-edge CV models.",
    },
  ];

  return (
    <section className="space-y-8">
      <h1 className="text-4xl font-bold text-blue-700">Our AI Services</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service) => (
          <div
            key={service.title}
            className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition"
          >
            <h2 className="text-xl font-semibold mb-2 text-blue-600">
              {service.title}
            </h2>
            <p className="text-gray-700">{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
