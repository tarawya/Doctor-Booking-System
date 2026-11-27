import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { formatINR } from '../utils/currencyUtils';
import styles from './DoctorCard.module.css';

/**
 * DoctorCard Component
 * Receives `doctor` object via React props and renders physician summary,
 * resilient portrait fallback, unboxed metadata, and action buttons.
 */
export default function DoctorCard({ doctor }) {
  const [imgFailed, setImgFailed] = useState(false);

  const showImage = Boolean(doctor.image) && !imgFailed;

  return (
    <article className={styles.card}>
      <div>
        <div className={styles.headerRow}>
          <div className={styles.avatarWrap}>
            {showImage ? (
              <img
                src={doctor.image}
                alt={`${doctor.name}, ${doctor.specialization}`}
                className={styles.avatarImg}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
              />
            ) : (
              <span className={styles.avatarFallback} aria-hidden="true">
                {doctor.initials}
              </span>
            )}
          </div>

          <div className={styles.identity}>
            <h3 className={styles.name}>{doctor.name}</h3>
            <p className={styles.credentials}>{doctor.credentials}</p>

            <div className={styles.metaLine}>
              <span className={styles.metaAccent}>{doctor.specialization}</span>
              <span aria-hidden="true">·</span>
              <span className="cb-tabular">{doctor.experienceYears} yrs exp</span>
              <span aria-hidden="true">·</span>
              <span
                className="cb-tabular"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}
              >
                <Star size={14} fill="#0284C7" color="#0284C7" aria-hidden="true" />
                {doctor.rating.toFixed(1)} ({doctor.reviewCount})
              </span>
            </div>
          </div>
        </div>

        <p className={styles.bio}>{doctor.bio}</p>
      </div>

      <div className={styles.footerRow}>
        <div className={styles.feeBlock}>
          <span className={styles.feeLabel}>Consultation Fee</span>
          <span className={styles.feeValue}>{formatINR(doctor.consultationFee)}</span>
        </div>

        <div className={styles.actions}>
          <Link to={`/doctors/${doctor.id}`} className="cb-btn cb-btn-secondary">
            View Profile
          </Link>
          <Link to={`/book?doctorId=${doctor.id}`} className="cb-btn cb-btn-primary">
            Book
          </Link>
        </div>
      </div>
    </article>
  );
}
