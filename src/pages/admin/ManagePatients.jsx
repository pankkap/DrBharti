import React, { useState, useMemo, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TextField,
  InputAdornment,
  Avatar,
  Chip,
  Button,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  MenuItem,
  Stack,
  Tooltip,
  Tabs,
  Tab,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Badge,
  Alert,
  AlertTitle,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import PersonIcon from '@mui/icons-material/Person';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import HistoryIcon from '@mui/icons-material/History';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import AssignmentIcon from '@mui/icons-material/Assignment';
import AddIcon from '@mui/icons-material/Add';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import VisibilityIcon from '@mui/icons-material/Visibility';
import DescriptionIcon from '@mui/icons-material/Description';
import LocalPharmacyIcon from '@mui/icons-material/LocalPharmacy';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import * as XLSX from 'xlsx';
import { useApp } from '../../context/AppContext';
import { INITIAL_CLINICAL_RECORDS } from '../../data/initialData';

const ManagePatients = () => {
  const {
    patients = [],
    appointments = [],
    addPatient,
    updatePatient,
    deletePatient,
    clinicalRecords = {},
    loadClinicalRecords,
    addClinicalRecord,
    updateClinicalRecord,
    deleteClinicalRecord,
    getClinicalRecords,
    activeDoctorId,
    showCursorSnack,
  } = useApp();

  const [search, setSearch] = useState('');
  const [patientModal, setPatientModal] = useState({
    open: false,
    mode: 'add',
    id: null,
    formData: {
      name: '',
      mobile: '',
      email: '',
      age: '',
      gender: 'Male',
      bloodGroup: '',
      address: '',
      notes: '',
    },
  });

  const [historyModal, setHistoryModal] = useState({ open: false, patient: null, list: [] });
  const DEFAULT_CLINICAL_RECORD_FORM = {
    visitDate: new Date().toISOString().split('T')[0],
    visitType: 'Consultation',
    chiefComplaint: '',
    diagnosis: '',
    treatmentGiven: '',
    prescription: '',
    medicines: [],
    followUpDate: '',
    followUpReason: '',
    notes: '',
    vitals: {
      bp: '',
      pulse: '',
      temp: '',
      spo2: '',
    },
  };

  const [clinicalModal, setClinicalModal] = useState({ open: false, patient: null, tab: 0 });
  const [clinicalRecordModal, setClinicalRecordModal] = useState({
    open: false,
    mode: 'add',
    patientId: null,
    recordId: null,
    formData: DEFAULT_CLINICAL_RECORD_FORM,
  });

  const [loadingClinical, setLoadingClinical] = useState({});

  const normalizePhone = (phone) => String(phone || '').replace(/\D/g, '').slice(-10);

  const getPatientKeyId = (patient) => {
    const cleanPhone = String(patient?.mobile || '').replace(/\D/g, '');
    if (cleanPhone) return `PAT-${cleanPhone}`;
    return patient?.id || '';
  };

  // Merge Firestore patients with appointments to get full count and latest visit
  const mergedPatients = useMemo(() => {
    const map = {};

    // 1. Load persistent Firestore patients
    patients.forEach((p) => {
      const key = normalizePhone(p.mobile) || p.id;
      const clinicalKey = getPatientKeyId(p);
      map[key] = {
        id: p.id,
        name: p.name || 'Unnamed',
        mobile: p.mobile || '',
        email: p.email || 'N/A',
        age: p.age || 'N/A',
        gender: p.gender || 'N/A',
        bloodGroup: p.bloodGroup || 'N/A',
        address: p.address || 'N/A',
        notes: p.notes || '',
        totalAppointments: 0,
        lastVisit: p.lastVisit || 'N/A',
        lastProblem: p.lastProblem || 'N/A',
        totalClinicalRecords: (clinicalRecords[clinicalKey] || []).length,
      };
    });

    // 2. Count appointments and update last visit
    appointments.forEach((apt) => {
      const key = normalizePhone(apt.mobile) || apt.mobile;
      if (!key) return;
      if (!map[key]) {
        const cleanPhone = String(apt.mobile || '').replace(/\D/g, '');
        const clinicalKey = cleanPhone ? `PAT-${cleanPhone}` : `PAT-${key}`;
        map[key] = {
          id: clinicalKey,
          name: apt.patientName,
          mobile: apt.mobile,
          email: apt.email || 'N/A',
          age: apt.age || 'N/A',
          gender: apt.gender || 'N/A',
          bloodGroup: 'N/A',
          address: apt.address || 'N/A',
          notes: '',
          totalAppointments: 1,
          lastVisit: apt.preferredDate,
          lastProblem: apt.problem,
          totalClinicalRecords: (clinicalRecords[clinicalKey] || []).length,
        };
      } else {
        map[key].totalAppointments += 1;
        if (apt.preferredDate && (map[key].lastVisit === 'N/A' || apt.preferredDate > map[key].lastVisit)) {
          map[key].lastVisit = apt.preferredDate;
          if (apt.problem) map[key].lastProblem = apt.problem;
        } else if (apt.problem && map[key].lastProblem === 'N/A') {
          map[key].lastProblem = apt.problem;
        }
      }
    });

    return Object.values(map);
  }, [patients, appointments, clinicalRecords]);

  // Subscribe to clinical records for patients so table counts and visit history stay in sync
  const patientClinicalKeys = useMemo(
    () => Array.from(new Set(mergedPatients.map((p) => getPatientKeyId(p)).filter(Boolean))),
    [mergedPatients]
  );

  useEffect(() => {
    const unsubs = patientClinicalKeys.map((patientId) => loadClinicalRecords(patientId));
    return () => {
      unsubs.forEach((unsub) => {
        if (typeof unsub === 'function') unsub();
      });
    };
  }, [patientClinicalKeys.join(',')]);

  const filteredPatients = useMemo(() => {
    const s = (search || '').toLowerCase();
    return mergedPatients.filter((p) => {
      const name = (p.name || '').toLowerCase();
      const mobile = String(p.mobile || '');
      const email = (p.email || '').toLowerCase();
      const problem = (p.lastProblem || '').toLowerCase();
      return name.includes(s) || mobile.includes(s) || email.includes(s) || problem.includes(s);
    });
  }, [mergedPatients, search]);

  const handleOpenAdd = () => {
    setPatientModal({
      open: true,
      mode: 'add',
      id: null,
      formData: {
        name: '',
        mobile: '',
        email: '',
        age: '',
        gender: 'Male',
        bloodGroup: '',
        address: '',
        notes: '',
      },
    });
  };

  const handleOpenEdit = (p) => {
    setPatientModal({
      open: true,
      mode: 'edit',
      id: p.id,
      formData: {
        name: p.name,
        mobile: p.mobile,
        email: p.email === 'N/A' ? '' : p.email,
        age: p.age === 'N/A' ? '' : p.age,
        gender: p.gender === 'N/A' ? 'Male' : p.gender,
        bloodGroup: p.bloodGroup === 'N/A' ? '' : p.bloodGroup,
        address: p.address === 'N/A' ? '' : p.address,
        notes: p.notes || '',
      },
    });
  };

  const handleSavePatient = async (e) => {
    e.preventDefault();
    const data = patientModal.formData;
    if (!data.name || !data.mobile) return;

    if (patientModal.mode === 'add') {
      await addPatient(data);
      showCursorSnack('Patient record saved to Firestore successfully!', e, {
        title: 'Patient Added',
        severity: 'success',
      });
    } else {
      await updatePatient(patientModal.id, data);
      showCursorSnack('Patient record updated in Firestore successfully!', e, {
        title: 'Patient Updated',
        severity: 'success',
      });
    }

    setPatientModal({ open: false, mode: 'add', id: null, formData: {} });
  };

  const handleDeletePatient = async (p, e) => {
    if (window.confirm(`Are you sure you want to delete patient "${p.name}"?`)) {
      await deletePatient(p.id);
      showCursorSnack('Patient record deleted.', e, {
        title: 'Deleted',
        severity: 'info',
      });
    }
  };

  const [seedingDummy, setSeedingDummy] = useState(false);

  const handleSeedDummyVisits = async (e) => {
    setSeedingDummy(true);
    let addedCount = 0;
    try {
      for (const p of mergedPatients) {
        const patientId = getPatientKeyId(p);
        if (!patientId) continue;
        const existing = getClinicalRecords(patientId);
        if (existing && existing.length > 0) continue;

        const templateRecords = INITIAL_CLINICAL_RECORDS[patientId];
        if (templateRecords && templateRecords.length > 0) {
          for (const rec of templateRecords) {
            await addClinicalRecord(patientId, rec);
            addedCount += 1;
          }
        } else {
          const visitDate =
            p.lastVisit && p.lastVisit !== 'N/A'
              ? p.lastVisit
              : new Date().toISOString().split('T')[0];
          const followUp = new Date(new Date(visitDate).getTime() + 14 * 86400000)
            .toISOString()
            .split('T')[0];
          const concern =
            p.lastProblem && p.lastProblem !== 'N/A'
              ? p.lastProblem
              : 'Routine Dental & Aesthetic Consultation';

          await addClinicalRecord(patientId, {
            visitDate,
            visitType: 'Consultation',
            chiefComplaint: concern,
            diagnosis: `Clinical evaluation for ${concern}`,
            treatmentGiven:
              'Comprehensive examination, digital imaging/assessment, and personalized treatment plan discussed with patient.',
            prescription:
              'Maintain oral/skin hygiene protocol. Follow prescribed medication schedule and return for review.',
            medicines: [
              {
                name: 'Amoxicillin 500mg',
                dosage: '1 capsule',
                frequency: 'TDS',
                duration: '5 days',
                instructions: 'After meals',
              },
              {
                name: 'Paracetamol 650mg',
                dosage: '1 tablet',
                frequency: 'SOS',
                duration: '3 days',
                instructions: 'After meals for discomfort',
              },
            ],
            followUpDate: followUp,
            followUpReason: 'Progress review & next procedure step',
            notes: `Initial dummy visit record generated for ${p.name}.`,
            vitals: { bp: '120/80', pulse: '74', temp: '98.6', spo2: '99' },
          });
          addedCount += 1;
        }
      }

      showCursorSnack(
        addedCount > 0
          ? `Added ${addedCount} dummy visit record(s) across visitors!`
          : 'All visitors already have visit records.',
        e,
        { title: 'Dummy Visits Seeded', severity: 'success' }
      );
    } catch (err) {
      showCursorSnack('Error seeding dummy visits', e, { title: 'Error', severity: 'error' });
    } finally {
      setSeedingDummy(false);
    }
  };

  const exportToExcel = () => {
    const data = filteredPatients.map((p) => ({
      'Doctor ID': activeDoctorId,
      'Patient Name': p.name,
      'Mobile Number': p.mobile,
      Email: p.email,
      Age: p.age,
      Gender: p.gender,
      'Blood Group': p.bloodGroup,
      Address: p.address,
      'Total Visits': p.totalAppointments,
      'Clinical Records': p.totalClinicalRecords,
      'Last Visit Date': p.lastVisit,
      'Last Problem': p.lastProblem,
      Notes: p.notes,
    }));

    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Patients');
    XLSX.writeFile(wb, `Patients_${activeDoctorId || 'Doctor'}_${new Date().toISOString().slice(0, 10)}.xlsx`);
  };

  // Clinical Records Functions
  const handleOpenClinical = (p) => {
    setClinicalModal({ open: true, patient: p, tab: 0 });
    const patientId = getPatientKeyId(p);
    if (patientId) {
      const hasCached = (clinicalRecords[patientId] || []).length > 0;
      if (!hasCached) {
        setLoadingClinical((prev) => ({ ...prev, [patientId]: true }));
      }
      loadClinicalRecords(patientId, () => {
        setLoadingClinical((prev) => ({ ...prev, [patientId]: false }));
      });
    }
  };

  const handleCloseClinical = () => {
    setClinicalModal({ open: false, patient: null, tab: 0 });
  };

  const handleAddClinicalRecord = (patient, prefill = {}) => {
    const patientId = getPatientKeyId(patient);
    const existingRecords = getClinicalRecords(patientId);
    const lastRecord = existingRecords[0]; // Most recent first
    
    setClinicalRecordModal({
      open: true,
      mode: 'add',
      patientId,
      recordId: null,
      formData: {
        visitDate: prefill.visitDate || new Date().toISOString().split('T')[0],
        visitType: prefill.visitType || 'Consultation',
        chiefComplaint: prefill.chiefComplaint || '',
        diagnosis: '',
        treatmentGiven: '',
        prescription: '',
        medicines: lastRecord?.medicines || [],
        followUpDate: '',
        followUpReason: '',
        notes: prefill.notes || '',
        vitals: {
          bp: '',
          pulse: '',
          temp: '',
          spo2: '',
        },
      },
    });
  };

  const handleEditClinicalRecord = (patientId, record) => {
    setClinicalRecordModal({
      open: true,
      mode: 'edit',
      patientId,
      recordId: record.id,
      formData: {
        visitDate: record.visitDate || '',
        visitType: record.visitType || 'Consultation',
        chiefComplaint: record.chiefComplaint || '',
        diagnosis: record.diagnosis || '',
        treatmentGiven: record.treatmentGiven || '',
        prescription: record.prescription || '',
        medicines: record.medicines || [],
        followUpDate: record.followUpDate || '',
        followUpReason: record.followUpReason || '',
        notes: record.notes || '',
        vitals: record.vitals || { bp: '', pulse: '', temp: '', spo2: '' },
      },
    });
  };

  const handleSaveClinicalRecord = async (e) => {
    e.preventDefault();
    const data = clinicalRecordModal.formData;
    const { patientId, recordId, mode } = clinicalRecordModal;

    if (!data.visitDate || !data.chiefComplaint) {
      alert('Please fill in Visit Date and Chief Complaint');
      return;
    }

    try {
      if (mode === 'add') {
        await addClinicalRecord(patientId, data);
        showCursorSnack('Clinical record added successfully!', e, {
          title: 'Visit Record Added',
          severity: 'success',
        });
      } else {
        await updateClinicalRecord(patientId, recordId, data);
        showCursorSnack('Clinical record updated successfully!', e, {
          title: 'Visit Record Updated',
          severity: 'success',
        });
      }
      setClinicalRecordModal({ open: false, mode: 'add', patientId: null, recordId: null, formData: DEFAULT_CLINICAL_RECORD_FORM });
    } catch (err) {
      showCursorSnack('Error saving clinical record', e, { title: 'Error', severity: 'error' });
    }
  };

  const handleDeleteClinicalRecord = async (patientId, recordId, e) => {
    if (window.confirm('Are you sure you want to delete this clinical record?')) {
      try {
        await deleteClinicalRecord(patientId, recordId);
        showCursorSnack('Clinical record deleted.', e, { title: 'Deleted', severity: 'info' });
      } catch (err) {
        showCursorSnack('Error deleting clinical record', e, { title: 'Error', severity: 'error' });
      }
    }
  };

  const getPatientClinicalRecords = (patient) => {
    const patientId = getPatientKeyId(patient);
    return getClinicalRecords(patientId);
  };

  const getPatientAppointments = (patient) => {
    const norm = normalizePhone(patient?.mobile);
    if (!norm) return [];
    return appointments
      .filter((a) => normalizePhone(a.mobile) === norm)
      .sort((a, b) => String(b.preferredDate || '').localeCompare(String(a.preferredDate || '')));
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  const visitTypeColors = {
    Consultation: '#0F4C81',
    Treatment: '#E11D48',
    FollowUp: '#F59E0B',
    Emergency: '#EF4444',
    Procedure: '#8B5CF6',
    Checkup: '#10B981',
  };

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4" fontWeight={700} color="#0F4C81" mb={0.5}>
            Patient Directory ({filteredPatients.length})
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Cloud Firestore patient records with clinical visit history & prescriptions.
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
          <TextField
            size="small"
            placeholder="Search patients..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon color="action" />
                </InputAdornment>
              ),
            }}
            sx={{ bgcolor: '#FFF', borderRadius: 2, minWidth: 230 }}
          />

          <Button
            variant="outlined"
            startIcon={<AssignmentIcon />}
            disabled={seedingDummy}
            onClick={handleSeedDummyVisits}
            sx={{ borderRadius: 2.5, fontWeight: 700, borderColor: '#CBD5E1', color: '#7C3AED' }}
          >
            {seedingDummy ? 'Seeding...' : 'Seed Dummy Visits'}
          </Button>

          <Button
            variant="outlined"
            startIcon={<FileDownloadIcon />}
            onClick={exportToExcel}
            sx={{ borderRadius: 2.5, fontWeight: 700, borderColor: '#CBD5E1', color: '#0F4C81' }}
          >
            Export Excel
          </Button>

          <Button
            variant="contained"
            startIcon={<PersonAddIcon />}
            onClick={handleOpenAdd}
            sx={{ bgcolor: '#E11D48', '&:hover': { bgcolor: '#BE123C' }, borderRadius: 2.5, fontWeight: 700 }}
          >
            Add Patient (Firestore)
          </Button>
        </Box>
      </Box>

      {/* Patient Table */}
      <Paper elevation={0} sx={{ borderRadius: 4, border: '1px solid #E2E8F0', bgcolor: '#FFF', overflow: 'hidden' }}>
        <Table sx={{ minWidth: 950 }}>
          <TableHead sx={{ bgcolor: '#F8FAFC' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 700 }}>Patient Name</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Mobile Number</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Age & Gender</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Address</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Appointments</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Clinical Records</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Last Visit</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Last Concern</TableCell>
              <TableCell sx={{ fontWeight: 700, textAlign: 'right' }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredPatients.length === 0 ? (
              <TableRow>
                <TableCell colSpan={9} sx={{ textAlign: 'center', py: 4, color: 'text.secondary' }}>
                  No patients found matching your search.
                </TableCell>
              </TableRow>
            ) : (
              filteredPatients.map((p) => {
                const patientApts = getPatientAppointments(p);
                const clinicalRecs = getPatientClinicalRecords(p);
                const lastClinical = clinicalRecs[0];
                return (
                  <TableRow key={p.mobile || p.id} hover>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Avatar sx={{ bgcolor: 'rgba(15, 76, 129, 0.1)', color: '#0F4C81' }}>
                          <PersonIcon />
                        </Avatar>
                        <Box>
                          <Typography variant="subtitle2" fontWeight={700} color="#0F4C81">
                            {p.name}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {p.email}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>

                    <TableCell sx={{ fontWeight: 600 }}>{p.mobile}</TableCell>
                    <TableCell>
                      {p.age} yrs {p.gender !== 'N/A' ? `(${p.gender})` : ''}
                    </TableCell>
                    <TableCell sx={{ maxWidth: 180 }}>{p.address}</TableCell>
                    <TableCell>
                      <Chip
                        label={`${p.totalAppointments} Appointment(s)`}
                        size="small"
                        sx={{ bgcolor: '#EFF6FF', color: '#1D4ED8', fontWeight: 700 }}
                      />
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={`${clinicalRecs.length} Record(s)`}
                        size="small"
                        icon={<AssignmentIcon fontSize="small" />}
                        sx={{ bgcolor: '#F3E8FF', color: '#7C3AED', fontWeight: 700 }}
                      />
                    </TableCell>
                    <TableCell>
                      {lastClinical ? (
                        <Box>
                          <Typography variant="body2" fontWeight={600} color="#0F4C81">
                            {formatDate(lastClinical.visitDate)}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {lastClinical.visitType}
                          </Typography>
                        </Box>
                      ) : (
                        <Typography variant="caption" color="text.secondary">
                          {p.lastVisit !== 'N/A' ? formatDate(p.lastVisit) : 'No visits'}
                        </Typography>
                      )}
                    </TableCell>
                    <TableCell sx={{ maxWidth: 160 }}>
                      {lastClinical ? (
                        <Typography variant="body2" color="text.primary">
                          {lastClinical.chiefComplaint}
                        </Typography>
                      ) : (
                        <Typography variant="body2" color="text.secondary">
                          {p.lastProblem || 'No records'}
                        </Typography>
                      )}
                    </TableCell>

                    <TableCell sx={{ textAlign: 'right' }}>
                      <Stack direction="row" spacing={0.5} justifyContent="flex-end">
                        <Tooltip title="Chat on WhatsApp">
                          <IconButton
                            size="small"
                            color="success"
                            onClick={() => {
                              const ph = p.mobile.replace(/\D/g, '');
                              window.open(`https://wa.me/${ph}`, '_blank');
                            }}
                          >
                            <WhatsAppIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>

                        <Tooltip title="View Appointment History">
                          <IconButton
                            size="small"
                            color="primary"
                            onClick={() => setHistoryModal({ open: true, patient: p, list: patientApts })}
                          >
                            <HistoryIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>

                        <Tooltip title="Clinical Records & Prescriptions">
                          <IconButton
                            size="small"
                            color="info"
                            onClick={() => handleOpenClinical(p)}
                          >
                            <AssignmentIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>

                        <Tooltip title="Edit Patient Details">
                          <IconButton size="small" color="warning" onClick={() => handleOpenEdit(p)}>
                            <EditIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>

                        <Tooltip title="Delete Patient">
                          <IconButton size="small" color="error" onClick={(e) => handleDeletePatient(p, e)}>
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </Stack>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </Paper>

      {/* Add / Edit Patient Modal */}
      <Dialog
        open={patientModal.open}
        onClose={() => setPatientModal({ open: false, mode: 'add', id: null, formData: {} })}
        maxWidth="sm"
        fullWidth
        PaperProps={{ sx: { borderRadius: 4, p: 1 } }}
      >
        <form onSubmit={handleSavePatient}>
          <DialogTitle sx={{ fontWeight: 800, color: '#0F4C81' }}>
            {patientModal.mode === 'add' ? 'Add New Patient Record (Firestore)' : 'Edit Patient Details'}
          </DialogTitle>
          <DialogContent dividers>
            <Grid container spacing={2} sx={{ mt: 0.5 }}>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Patient Full Name *"
                  required
                  fullWidth
                  size="small"
                  value={patientModal.formData.name || ''}
                  onChange={(e) =>
                    setPatientModal((prev) => ({
                      ...prev,
                      formData: { ...prev.formData, name: e.target.value },
                    }))
                  }
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  label="Mobile Number *"
                  required
                  fullWidth
                  size="small"
                  value={patientModal.formData.mobile || ''}
                  onChange={(e) =>
                    setPatientModal((prev) => ({
                      ...prev,
                      formData: { ...prev.formData, mobile: e.target.value },
                    }))
                  }
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  label="Email Address"
                  type="email"
                  fullWidth
                  size="small"
                  value={patientModal.formData.email || ''}
                  onChange={(e) =>
                    setPatientModal((prev) => ({
                      ...prev,
                      formData: { ...prev.formData, email: e.target.value },
                    }))
                  }
                />
              </Grid>

              <Grid item xs={6} sm={3}>
                <TextField
                  label="Age"
                  fullWidth
                  size="small"
                  value={patientModal.formData.age || ''}
                  onChange={(e) =>
                    setPatientModal((prev) => ({
                      ...prev,
                      formData: { ...prev.formData, age: e.target.value },
                    }))
                  }
                />
              </Grid>

              <Grid item xs={6} sm={3}>
                <TextField
                  select
                  label="Gender"
                  fullWidth
                  size="small"
                  value={patientModal.formData.gender || 'Male'}
                  onChange={(e) =>
                    setPatientModal((prev) => ({
                      ...prev,
                      formData: { ...prev.formData, gender: e.target.value },
                    }))
                  }
                >
                  <MenuItem value="Male">Male</MenuItem>
                  <MenuItem value="Female">Female</MenuItem>
                  <MenuItem value="Other">Other</MenuItem>
                </TextField>
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  label="Blood Group (e.g. O+, A+, B+)"
                  fullWidth
                  size="small"
                  value={patientModal.formData.bloodGroup || ''}
                  onChange={(e) =>
                    setPatientModal((prev) => ({
                      ...prev,
                      formData: { ...prev.formData, bloodGroup: e.target.value },
                    }))
                  }
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  label="Address / City"
                  fullWidth
                  size="small"
                  value={patientModal.formData.address || ''}
                  onChange={(e) =>
                    setPatientModal((prev) => ({
                      ...prev,
                      formData: { ...prev.formData, address: e.target.value },
                    }))
                  }
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  label="Medical Notes / Health History"
                  multiline
                  rows={2}
                  fullWidth
                  size="small"
                  value={patientModal.formData.notes || ''}
                  onChange={(e) =>
                    setPatientModal((prev) => ({
                      ...prev,
                      formData: { ...prev.formData, notes: e.target.value },
                    }))
                  }
                  placeholder="e.g. Diabetic, allergic to penicillin, previous root canal..."
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ p: 2 }}>
            <Button onClick={() => setPatientModal({ open: false, mode: 'add', id: null, formData: {} })}>
              Cancel
            </Button>
            <Button
              type="submit"
              variant="contained"
              sx={{ bgcolor: '#E11D48', '&:hover': { bgcolor: '#BE123C' }, fontWeight: 700, borderRadius: 2.5 }}
            >
              {patientModal.mode === 'add' ? 'Save Patient Record' : 'Update Record'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* Appointment History Modal */}
      <Dialog
        open={historyModal.open}
        onClose={() => setHistoryModal({ open: false, patient: null, list: [] })}
        maxWidth="md"
        fullWidth
        PaperProps={{ sx: { borderRadius: 4, p: 1 } }}
      >
        {historyModal.patient && (
          <>
            <DialogTitle sx={{ fontWeight: 800, color: '#0F4C81' }}>
              Appointment History - {historyModal.patient.name} ({historyModal.patient.mobile})
            </DialogTitle>
            <DialogContent dividers>
              {(!historyModal.list || historyModal.list.length === 0) ? (
                <Typography color="text.secondary" sx={{ py: 3, textAlign: 'center' }}>
                  No prior appointment records found for this patient phone number.
                </Typography>
              ) : (
                <Stack spacing={2}>
                  {historyModal.list.map((apt) => (
                    <Paper
                      key={apt.id}
                      elevation={0}
                      sx={{ p: 2, borderRadius: 3, border: '1px solid #E2E8F0', bgcolor: '#F8FAFC' }}
                    >
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                        <Typography variant="subtitle1" fontWeight={700} color="#0F4C81">
                          📅 {apt.preferredDate} ({apt.preferredTime})
                        </Typography>
                        <Chip label={apt.status} size="small" color={apt.status === 'Approved' ? 'success' : 'default'} />
                      </Box>
                      <Typography variant="body2" color="text.secondary">
                        <strong>Concern:</strong> {apt.problem || 'General Consultation'}
                      </Typography>
                      {apt.promoCode && (
                        <Typography variant="caption" color="secondary" display="block">
                          Applied Coupon: {apt.promoCode}
                        </Typography>
                      )}
                    </Paper>
                  ))}
                </Stack>
              )}
            </DialogContent>
            <DialogActions sx={{ p: 2 }}>
              <Button onClick={() => setHistoryModal({ open: false, patient: null, list: [] })} sx={{ fontWeight: 700 }}>
                Close
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>

      {/* Clinical Records Modal */}
      <Dialog
        open={clinicalModal.open}
        onClose={handleCloseClinical}
        maxWidth="lg"
        fullWidth
        PaperProps={{ sx: { borderRadius: 4, p: 0 } }}
      >
        {clinicalModal.patient && (
          <>
            <DialogTitle sx={{ fontWeight: 800, color: '#0F4C81', px: 3, pt: 2, pb: 1 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                <Box>
                  <Typography variant="h6">Clinical Records</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {clinicalModal.patient.name} • {clinicalModal.patient.mobile} • {clinicalModal.patient.age} yrs
                  </Typography>
                </Box>
                <Button
                  variant="contained"
                  startIcon={<AddIcon />}
                  onClick={() => handleAddClinicalRecord(clinicalModal.patient)}
                  sx={{ bgcolor: '#E11D48', '&:hover': { bgcolor: '#BE123C' }, borderRadius: 2.5 }}
                >
                  Add Visit Record
                </Button>
              </Box>
            </DialogTitle>
            <Divider />
            <DialogContent dividers sx={{ px: 3, pb: 2, maxHeight: '60vh', overflow: 'auto' }}>
              <Tabs value={clinicalModal.tab} onChange={(e, val) => setClinicalModal((prev) => ({ ...prev, tab: val }))} variant="fullWidth" sx={{ mb: 2 }}>
                <Tab label="Visit History" icon={<AssignmentIcon fontSize="small" />} />
                <Tab label="Prescriptions" icon={<LocalPharmacyIcon fontSize="small" />} />
                <Tab label="Follow-ups" icon={<CalendarTodayIcon fontSize="small" />} />
              </Tabs>

              {clinicalModal.tab === 0 && (
                // Visit History Tab
                <>
                  {loadingClinical[getPatientKeyId(clinicalModal.patient)] && (
                    <Box sx={{ textAlign: 'center', py: 4 }}>
                      <Typography color="text.secondary">Loading clinical records...</Typography>
                    </Box>
                  )}
                  {!loadingClinical[getPatientKeyId(clinicalModal.patient)] && (
                    <>
                      {getPatientClinicalRecords(clinicalModal.patient).length === 0 ? (
                        <Alert severity="info" sx={{ mb: 2 }}>
                          <AlertTitle>No Clinical Records</AlertTitle>
                          This patient has no clinical visit records yet. Click "Add Visit Record" to create the first record.
                        </Alert>
                      ) : (
                        <Box>
                          {getPatientClinicalRecords(clinicalModal.patient).map((record, index) => (
                            <Accordion key={record.id} defaultExpanded={index === 0} sx={{ mb: 2, border: '1px solid #E2E8F0', borderRadius: 2, '&:before': { display: 'none' } }}>
                              <AccordionSummary
                                expandIcon={<ExpandMoreIcon />}
                                sx={{ bgcolor: '#F8FAFC', borderRadius: 2, minHeight: 56 }}
                              >
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                    <Chip
                                      label={record.visitType || 'Consultation'}
                                      size="small"
                                      color="primary"
                                      sx={{ bgcolor: `${visitTypeColors[record.visitType] || '#0F4C81'}1A`, color: visitTypeColors[record.visitType] || '#0F4C81' }}
                                    />
                                    <Box>
                                      <Typography variant="subtitle2" fontWeight={700} color="#0F4C81">
                                        {formatDate(record.visitDate)}
                                      </Typography>
                                      <Typography variant="caption" color="text.secondary">
                                        {record.chiefComplaint}
                                      </Typography>
                                    </Box>
                                  </Box>
                                  <Box sx={{ display: 'flex', gap: 1 }}>
                                    <Tooltip title="Edit Record">
                                      <IconButton
                                        size="small"
                                        color="info"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          handleEditClinicalRecord(getPatientKeyId(clinicalModal.patient), record);
                                        }}
                                      >
                                        <EditIcon fontSize="small" />
                                      </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Delete Record">
                                      <IconButton
                                        size="small"
                                        color="error"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          handleDeleteClinicalRecord(getPatientKeyId(clinicalModal.patient), record.id, e);
                                        }}
                                      >
                                        <DeleteIcon fontSize="small" />
                                      </IconButton>
                                    </Tooltip>
                                  </Box>
                                </Box>
                              </AccordionSummary>
                              <AccordionDetails sx={{ pb: 1 }}>
                                <Divider sx={{ mb: 2 }} />
                                <Grid container spacing={2}>
                                  {record.chiefComplaint && (
                                    <Grid item xs={12} sm={6}>
                                      <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 0.5, fontWeight: 600 }}>Chief Complaint</Typography>
                                      <Typography variant="body2">{record.chiefComplaint}</Typography>
                                    </Grid>
                                  )}
                                  {record.diagnosis && (
                                    <Grid item xs={12} sm={6}>
                                      <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 0.5, fontWeight: 600 }}>Diagnosis</Typography>
                                      <Typography variant="body2">{record.diagnosis}</Typography>
                                    </Grid>
                                  )}
                                  {record.treatmentGiven && (
                                    <Grid item xs={12} sm={6}>
                                      <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 0.5, fontWeight: 600 }}>Treatment Given</Typography>
                                      <Typography variant="body2">{record.treatmentGiven}</Typography>
                                    </Grid>
                                  )}
                                  {record.prescription && (
                                    <Grid item xs={12} sm={6}>
                                      <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 0.5, fontWeight: 600 }}>Prescription Notes</Typography>
                                      <Typography variant="body2">{record.prescription}</Typography>
                                    </Grid>
                                  )}
                                  {(record.medicines && record.medicines.length > 0) && (
                                    <Grid item xs={12}>
                                      <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 0.5, fontWeight: 600 }}>Medicines Prescribed</Typography>
                                      <List dense>
                                        {record.medicines.map((med, i) => (
                                          <ListItem key={i} sx={{ px: 0, py: 0.2 }}>
                                            <ListItemIcon sx={{ minWidth: 28, color: '#E11D48' }}>
                                              <LocalPharmacyIcon fontSize="small" />
                                            </ListItemIcon>
                                            <ListItemText
                                              primary={med.name}
                                              secondary={med.dosage ? `${med.dosage}${med.frequency ? ` • ${med.frequency}` : ''}${med.duration ? ` • ${med.duration}` : ''}` : ''}
                                            />
                                          </ListItem>
                                        ))}
                                      </List>
                                    </Grid>
                                  )}
                                  {(record.vitals && (record.vitals.bp || record.vitals.pulse || record.vitals.temp || record.vitals.spo2)) && (
                                    <Grid item xs={12}>
                                      <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 0.5, fontWeight: 600 }}>Vitals</Typography>
                                      <Stack direction="row" spacing={2} sx={{ flexWrap: 'wrap' }}>
                                        {record.vitals.bp && <Typography variant="body2"><strong>BP:</strong> {record.vitals.bp}</Typography>}
                                        {record.vitals.pulse && <Typography variant="body2"><strong>Pulse:</strong> {record.vitals.pulse}</Typography>}
                                        {record.vitals.temp && <Typography variant="body2"><strong>Temp:</strong> {record.vitals.temp}</Typography>}
                                        {record.vitals.spo2 && <Typography variant="body2"><strong>SpO2:</strong> {record.vitals.spo2}</Typography>}
                                      </Stack>
                                    </Grid>
                                  )}
                                  {record.followUpDate && (
                                    <Grid item xs={12} sm={6}>
                                      <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 0.5, fontWeight: 600 }}>Follow-up Date</Typography>
                                      <Typography variant="body2" color="#E11D48" fontWeight={600}>
                                        {formatDate(record.followUpDate)} {record.followUpReason ? `• ${record.followUpReason}` : ''}
                                      </Typography>
                                    </Grid>
                                  )}
                                  {record.notes && (
                                    <Grid item xs={12}>
                                      <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 0.5, fontWeight: 600 }}>Additional Notes</Typography>
                                      <Typography variant="body2">{record.notes}</Typography>
                                    </Grid>
                                  )}
                                </Grid>
                              </AccordionDetails>
                            </Accordion>
                          ))}
                        </Box>
                      )}

                      {/* Previous Appointments / Visits */}
                      {getPatientAppointments(clinicalModal.patient).length > 0 && (
                        <Box sx={{ mt: 3 }}>
                          <Typography variant="subtitle2" fontWeight={800} color="#0F4C81" sx={{ mb: 1.5 }}>
                            Previous Appointments ({getPatientAppointments(clinicalModal.patient).length})
                          </Typography>
                          <Stack spacing={1.5}>
                            {getPatientAppointments(clinicalModal.patient).map((apt) => (
                              <Paper
                                key={apt.id}
                                elevation={0}
                                sx={{ p: 2, borderRadius: 2.5, border: '1px solid #E2E8F0', bgcolor: '#F8FAFC' }}
                              >
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>
                                  <Box>
                                    <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                                      <Typography variant="subtitle2" fontWeight={700} color="#0F4C81">
                                        {formatDate(apt.preferredDate)} {apt.preferredTime ? `• ${apt.preferredTime}` : ''}
                                      </Typography>
                                      <Chip
                                        label={apt.status || 'Pending'}
                                        size="small"
                                        color={apt.status === 'Approved' || apt.status === 'Completed' ? 'success' : 'default'}
                                      />
                                    </Stack>
                                    <Typography variant="body2" color="text.secondary">
                                      <strong>Concern:</strong> {apt.problem || 'General Consultation'}
                                    </Typography>
                                  </Box>
                                  <Button
                                    size="small"
                                    variant="outlined"
                                    startIcon={<AddIcon />}
                                    onClick={() =>
                                      handleAddClinicalRecord(clinicalModal.patient, {
                                        visitDate: apt.preferredDate,
                                        chiefComplaint: apt.problem || '',
                                        notes: apt.statusNotes || '',
                                      })
                                    }
                                    sx={{ borderRadius: 2, fontWeight: 700, textTransform: 'none' }}
                                  >
                                    Log Visit Record
                                  </Button>
                                </Box>
                              </Paper>
                            ))}
                          </Stack>
                        </Box>
                      )}
                    </>
                  )}
                </>
              )}

              {clinicalModal.tab === 1 && (
                // Prescriptions Tab - Consolidated view of all medicines prescribed
                <>
                  {getPatientClinicalRecords(clinicalModal.patient).length === 0 ? (
                    <Alert severity="info">
                      <AlertTitle>No Prescriptions</AlertTitle>
                      No prescriptions recorded yet.
                    </Alert>
                  ) : (
                    <Stack spacing={2}>
                      {getPatientClinicalRecords(clinicalModal.patient).flatMap((record) =>
                        (record.medicines || []).map((med, i) => ({
                          ...med,
                          visitDate: record.visitDate,
                          visitType: record.visitType,
                          recordId: record.id,
                          index: i,
                        }))
                      ).map((med, idx) => (
                        <Paper key={`${med.recordId}-${med.index}`} elevation={0} sx={{ p: 2, borderRadius: 2, border: '1px solid #E2E8F0', bgcolor: '#F8FAFC' }}>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                              <Avatar sx={{ bgcolor: '#E11D481A', color: '#E11D48' }}>
                                <LocalPharmacyIcon fontSize="small" />
                              </Avatar>
                              <Box>
                                <Typography variant="subtitle2" fontWeight={700} color="#0F4C81">
                                  {med.name}
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                  Prescribed on {formatDate(med.visitDate)} • {med.visitType}
                                </Typography>
                              </Box>
                            </Box>
                            <Box sx={{ textAlign: 'right', minWidth: 200 }}>
                              {med.dosage && <Typography variant="body2"><strong>Dosage:</strong> {med.dosage}</Typography>}
                              {med.frequency && <Typography variant="body2"><strong>Frequency:</strong> {med.frequency}</Typography>}
                              {med.duration && <Typography variant="body2"><strong>Duration:</strong> {med.duration}</Typography>}
                              {med.instructions && <Typography variant="caption" color="text.secondary">{med.instructions}</Typography>}
                            </Box>
                          </Box>
                        </Paper>
                      ))}
                    </Stack>
                  )}
                </>
              )}

              {clinicalModal.tab === 2 && (
                // Follow-ups Tab
                <>
                  {getPatientClinicalRecords(clinicalModal.patient).filter(r => r.followUpDate).length === 0 ? (
                    <Alert severity="info">
                      <AlertTitle>No Follow-ups Scheduled</AlertTitle>
                      No follow-up appointments recorded.
                    </Alert>
                  ) : (
                    <Stack spacing={2}>
                      {getPatientClinicalRecords(clinicalModal.patient)
                        .filter(r => r.followUpDate)
                        .sort((a, b) => new Date(a.followUpDate) - new Date(b.followUpDate))
                        .map((record) => (
                          <Paper key={record.id} elevation={0} sx={{ p: 2, borderRadius: 2, border: '1px solid #E2E8F0', bgcolor: '#FFF8E1' }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                              <Box>
                                <Typography variant="subtitle2" fontWeight={700} color="#F59E0B">
                                  Follow-up: {formatDate(record.followUpDate)}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                  Reason: {record.followUpReason || 'Not specified'}
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                  From visit on {formatDate(record.visitDate)} • {record.visitType}
                                </Typography>
                              </Box>
                              <Chip label={record.followUpDate < new Date().toISOString().split('T')[0] ? 'Overdue' : 'Upcoming'} size="small" color={record.followUpDate < new Date().toISOString().split('T')[0] ? 'error' : 'success'} />
                            </Box>
                          </Paper>
                        ))}
                    </Stack>
                  )}
                </>
              )}
            </DialogContent>
            <DialogActions sx={{ p: 2 }}>
              <Button onClick={handleCloseClinical} sx={{ fontWeight: 700 }}>
                Close
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>

      {/* Add / Edit Clinical Record Modal */}
      <Dialog
        open={clinicalRecordModal.open}
        onClose={() => setClinicalRecordModal({ open: false, mode: 'add', patientId: null, recordId: null, formData: DEFAULT_CLINICAL_RECORD_FORM })}
        maxWidth="lg"
        fullWidth
        PaperProps={{ sx: { borderRadius: 4, p: 1 } }}
      >
        <form onSubmit={handleSaveClinicalRecord}>
          <DialogTitle sx={{ fontWeight: 800, color: '#0F4C81' }}>
            {clinicalRecordModal.mode === 'add' ? 'Add New Visit Record' : 'Edit Visit Record'}
          </DialogTitle>
          <DialogContent dividers>
            <Grid container spacing={2} sx={{ mt: 0.5 }}>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Visit Date *"
                  type="date"
                  required
                  fullWidth
                  size="small"
                  value={clinicalRecordModal.formData.visitDate}
                  onChange={(e) =>
                    setClinicalRecordModal((prev) => ({
                      ...prev,
                      formData: { ...prev.formData, visitDate: e.target.value },
                    }))
                  }
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  select
                  label="Visit Type"
                  fullWidth
                  size="small"
                  value={clinicalRecordModal.formData.visitType}
                  onChange={(e) =>
                    setClinicalRecordModal((prev) => ({
                      ...prev,
                      formData: { ...prev.formData, visitType: e.target.value },
                    }))
                  }
                >
                  <MenuItem value="Consultation">Consultation</MenuItem>
                  <MenuItem value="Treatment">Treatment</MenuItem>
                  <MenuItem value="FollowUp">Follow-up</MenuItem>
                  <MenuItem value="Emergency">Emergency</MenuItem>
                  <MenuItem value="Procedure">Procedure</MenuItem>
                  <MenuItem value="Checkup">Checkup</MenuItem>
                </TextField>
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  label="Chief Complaint *"
                  required
                  fullWidth
                  size="small"
                  value={clinicalRecordModal.formData.chiefComplaint}
                  onChange={(e) =>
                    setClinicalRecordModal((prev) => ({
                      ...prev,
                      formData: { ...prev.formData, chiefComplaint: e.target.value },
                    }))
                  }
                  placeholder="e.g. Severe toothache upper right molar"
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  label="Diagnosis"
                  fullWidth
                  size="small"
                  value={clinicalRecordModal.formData.diagnosis}
                  onChange={(e) =>
                    setClinicalRecordModal((prev) => ({
                      ...prev,
                      formData: { ...prev.formData, diagnosis: e.target.value },
                    }))
                  }
                  placeholder="e.g. Irreversible pulpitis #16"
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  label="Treatment Given"
                  multiline
                  rows={2}
                  fullWidth
                  size="small"
                  value={clinicalRecordModal.formData.treatmentGiven}
                  onChange={(e) =>
                    setClinicalRecordModal((prev) => ({
                      ...prev,
                      formData: { ...prev.formData, treatmentGiven: e.target.value },
                    }))
                  }
                  placeholder="e.g. Single-sitting RCT #16 under rubber dam, WaterLase irrigation, obturation with warm vertical compaction"
                />
              </Grid>

              {/* Vitals Section */}
              <Grid item xs={12}>
                <Typography variant="subtitle2" fontWeight={700} color="#0F4C81" sx={{ mb: 1, display: 'block' }}>
                  Vitals
                </Typography>
              </Grid>
              <Grid item xs={6} sm={3}>
                <TextField
                  label="BP (mmHg)"
                  fullWidth
                  size="small"
                  value={clinicalRecordModal.formData?.vitals?.bp || ''}
                  onChange={(e) =>
                    setClinicalRecordModal((prev) => ({
                      ...prev,
                      formData: { ...prev.formData, vitals: { ...(prev.formData?.vitals || {}), bp: e.target.value } },
                    }))
                  }
                  placeholder="120/80"
                />
              </Grid>
              <Grid item xs={6} sm={3}>
                <TextField
                  label="Pulse (bpm)"
                  fullWidth
                  size="small"
                  value={clinicalRecordModal.formData?.vitals?.pulse || ''}
                  onChange={(e) =>
                    setClinicalRecordModal((prev) => ({
                      ...prev,
                      formData: { ...prev.formData, vitals: { ...(prev.formData?.vitals || {}), pulse: e.target.value } },
                    }))
                  }
                  placeholder="72"
                />
              </Grid>
              <Grid item xs={6} sm={3}>
                <TextField
                  label="Temp (°F)"
                  fullWidth
                  size="small"
                  value={clinicalRecordModal.formData?.vitals?.temp || ''}
                  onChange={(e) =>
                    setClinicalRecordModal((prev) => ({
                      ...prev,
                      formData: { ...prev.formData, vitals: { ...(prev.formData?.vitals || {}), temp: e.target.value } },
                    }))
                  }
                  placeholder="98.6"
                />
              </Grid>
              <Grid item xs={6} sm={3}>
                <TextField
                  label="SpO2 (%)"
                  fullWidth
                  size="small"
                  value={clinicalRecordModal.formData?.vitals?.spo2 || ''}
                  onChange={(e) =>
                    setClinicalRecordModal((prev) => ({
                      ...prev,
                      formData: { ...prev.formData, vitals: { ...(prev.formData?.vitals || {}), spo2: e.target.value } },
                    }))
                  }
                  placeholder="99"
                />
              </Grid>

              {/* Medicines Section */}
              <Grid item xs={12}>
                <Typography variant="subtitle2" fontWeight={700} color="#0F4C81" sx={{ mb: 1, mt: 1, display: 'block' }}>
                  Medicines Prescribed
                </Typography>
              </Grid>
              <Grid item xs={12}>
                <Box sx={{ border: '1px solid #E2E8F0', borderRadius: 2, p: 2, bgcolor: '#F8FAFC' }}>
                  {(clinicalRecordModal.formData?.medicines || []).map((med, idx) => (
                    <Grid container spacing={2} key={idx} sx={{ mb: idx < (clinicalRecordModal.formData?.medicines || []).length - 1 ? 2 : 0, pb: idx < (clinicalRecordModal.formData?.medicines || []).length - 1 ? 2 : 0, borderBottom: idx < (clinicalRecordModal.formData?.medicines || []).length - 1 ? '1px solid #E2E8F0' : 'none' }}>
                      <Grid item xs={12} sm={4}>
                        <TextField
                          label="Medicine Name"
                          fullWidth
                          size="small"
                          value={med.name}
                          onChange={(e) => {
                            const updated = [...clinicalRecordModal.formData.medicines];
                            updated[idx] = { ...updated[idx], name: e.target.value };
                            setClinicalRecordModal((prev) => ({ ...prev, formData: { ...prev.formData, medicines: updated } }));
                          }}
                          placeholder="e.g. Amoxicillin 500mg"
                        />
                      </Grid>
                      <Grid item xs={6} sm={3}>
                        <TextField
                          label="Dosage"
                          fullWidth
                          size="small"
                          value={med.dosage}
                          onChange={(e) => {
                            const updated = [...clinicalRecordModal.formData.medicines];
                            updated[idx] = { ...updated[idx], dosage: e.target.value };
                            setClinicalRecordModal((prev) => ({ ...prev, formData: { ...prev.formData, medicines: updated } }));
                          }}
                          placeholder="e.g. 500mg"
                        />
                      </Grid>
                      <Grid item xs={6} sm={3}>
                        <TextField
                          label="Frequency"
                          fullWidth
                          size="small"
                          value={med.frequency}
                          onChange={(e) => {
                            const updated = [...clinicalRecordModal.formData.medicines];
                            updated[idx] = { ...updated[idx], frequency: e.target.value };
                            setClinicalRecordModal((prev) => ({ ...prev, formData: { ...prev.formData, medicines: updated } }));
                          }}
                          placeholder="e.g. TDS x 5 days"
                        />
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <TextField
                          label="Duration"
                          fullWidth
                          size="small"
                          value={med.duration}
                          onChange={(e) => {
                            const updated = [...clinicalRecordModal.formData.medicines];
                            updated[idx] = { ...updated[idx], duration: e.target.value };
                            setClinicalRecordModal((prev) => ({ ...prev, formData: { ...prev.formData, medicines: updated } }));
                          }}
                          placeholder="e.g. 5 days"
                        />
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <TextField
                          label="Instructions"
                          fullWidth
                          size="small"
                          value={med.instructions}
                          onChange={(e) => {
                            const updated = [...clinicalRecordModal.formData.medicines];
                            updated[idx] = { ...updated[idx], instructions: e.target.value };
                            setClinicalRecordModal((prev) => ({ ...prev, formData: { ...prev.formData, medicines: updated } }));
                          }}
                          placeholder="e.g. After meals"
                        />
                      </Grid>
                      <Grid item xs={12} sm={2}>
                        <Box sx={{ display: 'flex', alignItems: 'flex-end' }}>
                          <IconButton
                            size="small"
                            color="error"
                            onClick={() => {
                              const updated = clinicalRecordModal.formData.medicines.filter((_, i) => i !== idx);
                              setClinicalRecordModal((prev) => ({ ...prev, formData: { ...prev.formData, medicines: updated } }));
                            }}
                            sx={{ mt: 1 }}
                          >
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                        </Box>
                      </Grid>
                    </Grid>
                  ))}
                  <Button
                    variant="outlined"
                    startIcon={<AddIcon />}
                    onClick={() => {
                      const updated = [...(clinicalRecordModal.formData?.medicines || []), { name: '', dosage: '', frequency: '', duration: '', instructions: '' }];
                      setClinicalRecordModal((prev) => ({ ...prev, formData: { ...prev.formData, medicines: updated } }));
                    }}
                    sx={{ mt: 1 }}
                  >
                    Add Medicine
                  </Button>
                </Box>
              </Grid>

              <Grid item xs={12}>
                <TextField
                  label="Prescription Notes"
                  multiline
                  rows={2}
                  fullWidth
                  size="small"
                  value={clinicalRecordModal.formData.prescription}
                  onChange={(e) =>
                    setClinicalRecordModal((prev) => ({
                      ...prev,
                      formData: { ...prev.formData, prescription: e.target.value },
                    }))
                  }
                  placeholder="Additional prescription instructions, precautions, diet advice..."
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  label="Follow-up Date"
                  type="date"
                  fullWidth
                  size="small"
                  value={clinicalRecordModal.formData.followUpDate}
                  onChange={(e) =>
                    setClinicalRecordModal((prev) => ({
                      ...prev,
                      formData: { ...prev.formData, followUpDate: e.target.value },
                    }))
                  }
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  label="Follow-up Reason"
                  fullWidth
                  size="small"
                  value={clinicalRecordModal.formData.followUpReason}
                  onChange={(e) =>
                    setClinicalRecordModal((prev) => ({
                      ...prev,
                      formData: { ...prev.formData, followUpReason: e.target.value },
                    }))
                  }
                  placeholder="e.g. Post-RCT crown placement, suture removal"
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  label="Additional Notes"
                  multiline
                  rows={2}
                  fullWidth
                  size="small"
                  value={clinicalRecordModal.formData.notes}
                  onChange={(e) =>
                    setClinicalRecordModal((prev) => ({
                      ...prev,
                      formData: { ...prev.formData, notes: e.target.value },
                    }))
                  }
                  placeholder="Any additional clinical notes..."
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ p: 2 }}>
            <Button onClick={() => setClinicalRecordModal({ open: false, mode: 'add', patientId: null, recordId: null, formData: DEFAULT_CLINICAL_RECORD_FORM })}>
              Cancel
            </Button>
            <Button
              type="submit"
              variant="contained"
              sx={{ bgcolor: '#E11D48', '&:hover': { bgcolor: '#BE123C' }, fontWeight: 700, borderRadius: 2.5 }}
            >
              {clinicalRecordModal.mode === 'add' ? 'Save Visit Record' : 'Update Visit Record'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
};

export default ManagePatients;