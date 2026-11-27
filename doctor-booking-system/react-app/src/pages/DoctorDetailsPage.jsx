import { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import DoctorProfile from '../components/DoctorProfile';
import { fetchDoctorById, fetchAvailableSlots } from '../services/apiService';
import { theme } from '../styles/theme';

/**
 * DoctorDetailsPage
 * Fetches full physician profile and real-time slot availability for the selected date.
 */
export default function DoctorDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [selectedDate, setSelectedDate] = useState('');
  const [slots, setSlots] = useState([]);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState('');

  useEffect(() => {
    let active = true;
    async function loadDoctor() {
      setLoading(true);
      setError('');
      try {
        const data = await fetchDoctorById(id);
        if (active) {
          setDoctor(data);
          setSelectedDate(data.availableDates[0]?.iso || '');
        }
      } catch (err) {
        if (active) setError(err.message || 'Physician not found.');
      } finally {
        if (active) setLoading(false);
      }
    }
    loadDoctor();
    return () => {
      active = false;
    };
  }, [id]);

  useEffect(() => {
    let active = true;
    async function loadSlots() {
      if (!id || !selectedDate) return;
      setSlotsLoading(true);
      setSelectedSlot('');
      try {
        const data = await fetchAvailableSlots(id, selectedDate);
        if (active) setSlots(data);
      } catch {
        if (active) setSlots([]);
      } finally {
        if (active) setSlotsLoading(false);
      }
    }
    loadSlots();
    return () => {
      active = false;
    };
  }, [id, selectedDate]);

  const handleProceedToBook = () => {
    if (!doctor || !selectedDate || !selectedSlot) return;
    navigate(
      `/book?doctorId=${encodeURIComponent(doctor.id)}&date=${encodeURIComponent(
        selectedDate
      )}&slot=${encodeURIComponent(selectedSlot)}`
    );
  };

  return (
    <div className="cb-section">
      <div className="cb-container">
        <div style={{ marginBottom: '20px' }}>
          <Link
            to="/doctors"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '0.875rem',
              fontWeight: 600,
              color: theme.colors.primary,
            }}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Back to Physicians
          </Link>
        </div>

        {loading && (
          <div className="cb-two-col-detail">
            <div className="cb-skeleton" style={{ height: '360px' }} />
            <div className="cb-skeleton" style={{ height: '360px' }} />
          </div>
        )}

        {!loading && error && (
          <div className="cb-banner cb-banner-error" role="alert">
            <div>
              <strong>Physician Profile Unavailable</strong>
              <p style={{ marginTop: '4px' }}>{error}</p>
            </div>
            <Link to="/doctors" className="cb-btn cb-btn-secondary">
              Browse Doctors
            </Link>
          </div>
        )}

        {!loading && !error && doctor && (
          <DoctorProfile
            doctor={doctor}
            selectedDate={selectedDate}
            onSelectDate={setSelectedDate}
            slots={slots}
            slotsLoading={slotsLoading}
            selectedSlot={selectedSlot}
            onSelectSlot={setSelectedSlot}
            onProceedToBook={handleProceedToBook}
          />
        )}
      </div>
    </div>
  );
}
