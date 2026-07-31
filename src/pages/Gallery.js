function Gallery() {
  const photos = [
    {
      file: 'climbing-top-of-tree.JPG',
      title: 'Tree Climbing & Removal',
      description: 'Professional climbing techniques for safe tree removal at any height.'
    },
    {
      file: 'cutting-stump.JPG',
      title: 'Stump Grinding',
      description: 'Clean stump removal leaving your yard clear and ready to use.'
    },
    {
      file: 'strapped-in-tree.JPG',
      title: 'Safety First',
      description: 'Fully harnessed and secured for every job — no shortcuts taken.'
    },
    {
      file: 'walnut-logs.JPG',
      title: 'Walnut Tree Logging',
      description: 'Harvested walnut timber — we split profits or pay a flat rate.'
    }
  ];

  const videos = [
    {
      file: 'cutting-branches-over-house.MP4',
      title: 'Cutting Branches Over House',
      description: 'Precise branch removal over structures — protecting your home throughout.'
    },
    {
      file: 'cutting-with-bucket-truck.MP4',
      title: 'Bucket Truck Services',
      description: 'Heavy equipment for large-scale jobs done safely and efficiently.'
    },
    {
      file: 'Large-tree-removal-by-house.MP4',
      title: 'Large Tree Removal',
      description: 'Taking down a large tree right next to a house with zero damage.'
    },
    {
      file: 'tree-removal-by-house.MP4',
      title: 'Tree Removal By House',
      description: 'Expert removal in tight spaces where precision matters most.'
    }
  ];

  return (
    <div className="gallery-page">

      <div className="gallery-hero">
        <h1>Our Work</h1>
        <p>Real jobs, real results. See what TLC Tree Care delivers for homeowners across Bevier, Sedalia, and Marshall.</p>
      </div>

      <div className="gallery-section">
        <h2 className="gallery-section-title">Photos</h2>
        <div className="photo-grid">
          {photos.map((photo, index) => (
            <div className="gallery-card" key={index}>
              <img
                src={`/images/${photo.file}`}
                alt={photo.title}
                className="gallery-img"
              />
              <div className="gallery-card-info">
                <h3>{photo.title}</h3>
                <p>{photo.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="gallery-section gallery-section-dark">
        <h2 className="gallery-section-title light">Videos</h2>
        <div className="photo-grid">
          {videos.map((video, index) => (
            <div className="gallery-card" key={index}>
              <video
                controls
                className="gallery-img"
                preload="metadata"
              >
                <source src={`/images/${video.file}`} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              <div className="gallery-card-info">
                <h3>{video.title}</h3>
                <p>{video.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="gallery-cta">
        <h2>Like What You See?</h2>
        <p>Call us today for a free estimate on your property.</p>
        <a href="tel:6608152851" className="call-button">📞 Call (660) 815-2851</a>
      </div>

    </div>
  );
}

export default Gallery;