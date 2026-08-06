function Navbar({ setCurrentPage }) {
  return (
    <nav>
      <h2>TLC Tree Care</h2>
      <ul>
        <li onClick={() => setCurrentPage('home')}>Home</li>
        <li onClick={() => setCurrentPage('services')}>Services</li>
        <li onClick={() => setCurrentPage('gallery')}>Gallery</li>
        <li onClick={() => setCurrentPage('booking')}>Booking</li>
        <li onClick={() => setCurrentPage('contact')}>Contact</li>
      </ul>
    </nav>
  );
}

export default Navbar;
