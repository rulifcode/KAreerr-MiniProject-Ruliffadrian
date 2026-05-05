export default function AboutSection() {
  return (
    <section id="about" className="dark-section" aria-labelledby="about-title">
      <div className="portrait-block">
        <img src="/assets/photoprofile.jpeg" alt="Portrait hitam putih Rulif Fadria Nirwansyah" />
      </div>
      <div className="statement-grid">
        <article>
          <p className="micro-label">Bio</p>
          <h2 id="about-title">Building interfaces that work well and feel right.</h2>
          <p>
            Saya Rulif Fadria Nirwansyah, Junior Front-End Developer berusia 21 tahun berbasis di Bandung.
            Fokus utama saya adalah membangun antarmuka web yang modern, responsif, dan berorientasi pada
            pengalaman pengguna dengan tujuan jangka panjang berkembang menjadi Full Stack Developer.
          </p>
        </article>
        <article>
          <p className="micro-label">My Approach</p>
          <p>
            Selain front-end, saya memiliki pemahaman di bidang Software Quality Assurance yang membantu saya
            lebih teliti dalam memastikan kualitas dan keandalan sebuah aplikasi. Bagi saya, kode yang baik
            bukan hanya soal fungsi, tetapi juga soal pengalaman yang dirasakan pengguna.
          </p>
        </article>
      </div>
    </section>
  );
}
