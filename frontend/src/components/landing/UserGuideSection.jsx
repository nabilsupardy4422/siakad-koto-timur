import { USER_GUIDE_COVER, USER_GUIDE_URL } from '../../Config/userGuide'
import './UserGuideSection.css'

export default function UserGuideSection() {
  return (
    <section id="panduan" className="guide-section" aria-labelledby="guide-heading">
      <div className="guide-container">
        <div className="guide-copy">
          <p className="guide-eyebrow">PUSAT PANDUAN DIGITAL</p>
          <h2 id="guide-heading">Kenali SIAKAD <span>lebih dekat.</span></h2>
          <p className="guide-description">
            Pelajari seluruh layanan akademik sekolah melalui buku panduan digital
            interaktif yang lengkap, terstruktur, dan mudah dipahami.
          </p>
          <dl className="guide-metadata">
            <div><dt>halaman</dt><dd>109</dd></div>
            <div><dt>bab panduan</dt><dd>8</dd></div>
            <div><dt>ruang kerja pengguna</dt><dd>5</dd></div>
          </dl>
          <p className="guide-device">Akses melalui desktop dan mobile</p>
          <a className="guide-cta" href={USER_GUIDE_URL} target="_blank" rel="noopener noreferrer"
            aria-label="Baca Panduan Digital, terbuka di tab baru">
            Baca Panduan Digital <span aria-hidden="true">↗</span>
          </a>
          <p className="guide-link-note">Dibuka melalui Heyzine di tab baru.</p>
        </div>

        <figure className="guide-publication">
          <div className="guide-publication-top"><span>SIAKAD / PANDUAN</span><span>01—08</span></div>
          <div className="guide-cover-slot">
            <img className="guide-cover" src={USER_GUIDE_COVER}
              alt="Sampul buku panduan digital SIAKAD SMA Negeri 1 V Koto Timur"
              width="990" height="1400" loading="lazy" decoding="async" />
          </div>
          <figcaption><span>Panduan penggunaan SIAKAD</span><span>109 hlm.</span></figcaption>
        </figure>
      </div>
    </section>
  )
}
