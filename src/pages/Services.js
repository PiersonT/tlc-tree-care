function Services() {
  const services = [
    {
      image: 'https://images.unsplash.com/photo-1617143520628-86934f404d06?w=600&q=80',
      title: 'Tree Removal',
      description: 'Safe and efficient removal of trees of any size. We handle everything from small yard trees to large hazardous trees, leaving your property clean and clear.'
    },
    {
      image: 'https://images.unsplash.com/photo-1754322449185-31f56117ed87?w=600&q=80',
      title: 'Tree Trimming & Pruning',
      description: 'Keep your trees healthy and looking their best. Our trimming and pruning services improve tree structure, promote growth, and eliminate dangerous overhanging branches.'
    },
    {
      image: 'https://images.unsplash.com/photo-1701198024529-b335a16a0f08?w=600&q=80',
      title: 'Stump Grinding',
      description: 'Remove unsightly stumps from your property quickly and cleanly. We grind stumps below ground level so you can reclaim your yard space.'
    },
    {
      image: 'https://images.unsplash.com/photo-1617615181070-ab4788da6d03?w=600&q=80',
      title: 'Walnut Tree Logging',
      description: 'Have walnut trees on your property? We offer logging services where we split the profits with you, or pay a flat rate to harvest the timber. Turn your trees into income.'
    },
  
    {
      image: 'https://images.unsplash.com/photo-1645466996104-22f4b160331b?w=600&q=80',
      title: 'Storm Damage Cleanup',
      description: 'Fast response when you need it most. We safely remove fallen trees and storm-damaged limbs to protect your home and restore your property after severe weather.'
    },
    {
      image: 'https://images.unsplash.com/photo-1763515188645-a09e188ad47c?w=600&q=80',
      title: 'Lot Clearing',
      description: 'Preparing land for construction, farming, or general cleanup? We clear lots of any size, removing trees, brush, and debris efficiently and professionally.'
    },
    
    {
      image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&q=80',
      title: 'Free Estimates',
      description: 'Not sure what you need or what it will cost? We offer free estimates on all services. Contact us today and we will come out to assess your property at no charge.'
    },
  ];

  return (
    <div className="services-page">
      <div className="services-hero">
        <h1>Our Services</h1>
        <p>Professional tree care for residential and commercial properties across Bevier, Sedalia, Marshall, and surrounding areas.</p>
      </div>

      <div className="services-grid">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <img
              src={service.image}
              alt={service.title}
              className="service-card-img"
            />
            <div className="service-card-body">
              <h2>{service.title}</h2>
              <p>{service.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="services-cta">
        <h2>Not Sure What You Need?</h2>
        <p>Call us today for a free estimate. We serve Bevier, Sedalia, Marshall, and a 50-mile radius.</p>
        <a href="tel:6608152851" className="call-button">📞 Call (660) 815-2851</a>
      </div>
    </div>
  );
}

export default Services;