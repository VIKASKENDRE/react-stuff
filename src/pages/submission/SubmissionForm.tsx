import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Upload,
  Film,
  Image,
  FileText,
  X,
  CheckCircle,
  AlertCircle,
  Calendar,
  User,
  Tag,
  Clock
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import Navigation from '../../components/Navigation';
import '../../App.css';

interface SubmissionData {
  title: string;
  description: string;
  category: string;
  tags: string[];
  duration: string;
  genre: string;
  language: string;
  country: string;
  productionYear: string;
  director: string;
  producer: string;
  writer: string;
  cast: string;
  crew: string;
  synopsis: string;
  directorStatement: string;
  technicalSpecs: {
    format: string;
    resolution: string;
    aspectRatio: string;
    frameRate: string;
    audioFormat: string;
  };
  files: {
    video?: File;
    poster?: File;
    stills?: File[];
    pressKit?: File;
    subtitle?: File;
  };
}

const SubmissionForm: React.FC = () => {
  const { contestId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const posterInputRef = useRef<HTMLInputElement>(null);
  const stillsInputRef = useRef<HTMLInputElement>(null);

  const [currentStep, setCurrentStep] = useState(1);
  const [submissionData, setSubmissionData] = useState<SubmissionData>({
    title: '',
    description: '',
    category: '',
    tags: [],
    duration: '',
    genre: '',
    language: '',
    country: '',
    productionYear: '',
    director: '',
    producer: '',
    writer: '',
    cast: '',
    crew: '',
    synopsis: '',
    directorStatement: '',
    technicalSpecs: {
      format: '',
      resolution: '',
      aspectRatio: '',
      frameRate: '',
      audioFormat: ''
    },
    files: {}
  });
  const [dragActive, setDragActive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);

  const contest = {
    id: contestId || '1',
    title: 'Indie Film Challenge 2024',
    deadline: '2024-04-15',
    maxDuration: '30 minutes',
    acceptedFormats: ['MP4', 'MOV', 'AVI'],
    categories: ['Documentary', 'Narrative', 'Animation', 'Experimental', 'Music Video']
  };

  const handleInputChange = (field: string, value: string) => {
    setSubmissionData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleTechnicalSpecChange = (field: string, value: string) => {
    setSubmissionData(prev => ({
      ...prev,
      technicalSpecs: {
        ...prev.technicalSpecs,
        [field]: value
      }
    }));
  };

  const handleTagAdd = (tag: string) => {
    if (tag && !submissionData.tags.includes(tag)) {
      setSubmissionData(prev => ({
        ...prev,
        tags: [...prev.tags, tag]
      }));
    }
  };

  const handleTagRemove = (tagToRemove: string) => {
    setSubmissionData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  const handleFileUpload = (type: keyof SubmissionData['files'], files: FileList | null) => {
    if (!files) return;

    const file = files[0];
    if (type === 'stills') {
      const stillsArray = Array.from(files);
      setSubmissionData(prev => ({
        ...prev,
        files: {
          ...prev.files,
          stills: stillsArray
        }
      }));
    } else {
      setSubmissionData(prev => ({
        ...prev,
        files: {
          ...prev.files,
          [type]: file
        }
      }));
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload('video', e.dataTransfer.files);
    }
  };

  const validateStep = (step: number): boolean => {
    const newErrors: string[] = [];

    switch (step) {
      case 1:
        if (!submissionData.title) newErrors.push('Title is required');
        if (!submissionData.category) newErrors.push('Category is required');
        if (!submissionData.description) newErrors.push('Description is required');
        break;
      case 2:
        if (!submissionData.files.video) newErrors.push('Video file is required');
        break;
      case 3:
        if (!submissionData.director) newErrors.push('Director name is required');
        if (!submissionData.productionYear) newErrors.push('Production year is required');
        break;
    }

    setErrors(newErrors);
    return newErrors.length === 0;
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const prevStep = () => {
    setCurrentStep(prev => prev - 1);
  };

  const handleSubmit = async () => {
    if (!validateStep(4)) return;

    setLoading(true);
    try {
      // Simulate API submission
      await new Promise(resolve => setTimeout(resolve, 2000));

      // In real app, upload files and submit data to API
      console.log('Submitting:', submissionData);

      // Navigate to dashboard with success message
      navigate('/dashboard', {
        state: {
          message: 'Submission completed successfully!',
          type: 'success'
        }
      });
    } catch (error) {
      setErrors(['Submission failed. Please try again.']);
    } finally {
      setLoading(false);
    }
  };

  const renderStep1 = () => (
    <div className="submission-step">
      <h3>Basic Information</h3>

      <div className="form-group">
        <label htmlFor="title">Project Title *</label>
        <input
          type="text"
          id="title"
          value={submissionData.title}
          onChange={(e) => handleInputChange('title', e.target.value)}
          placeholder="Enter your project title"
          className="form-input"
        />
      </div>

      <div className="form-group">
        <label htmlFor="category">Category *</label>
        <select
          id="category"
          value={submissionData.category}
          onChange={(e) => handleInputChange('category', e.target.value)}
          className="form-input"
        >
          <option value="">Select a category</option>
          {contest.categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="description">Description *</label>
        <textarea
          id="description"
          value={submissionData.description}
          onChange={(e) => handleInputChange('description', e.target.value)}
          placeholder="Brief description of your project"
          className="form-textarea"
          rows={4}
        />
      </div>

      <div className="form-group">
        <label htmlFor="genre">Genre</label>
        <input
          type="text"
          id="genre"
          value={submissionData.genre}
          onChange={(e) => handleInputChange('genre', e.target.value)}
          placeholder="e.g., Drama, Comedy, Thriller"
          className="form-input"
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="duration">Duration</label>
          <input
            type="text"
            id="duration"
            value={submissionData.duration}
            onChange={(e) => handleInputChange('duration', e.target.value)}
            placeholder="e.g., 15:30"
            className="form-input"
          />
        </div>
        <div className="form-group">
          <label htmlFor="language">Language</label>
          <input
            type="text"
            id="language"
            value={submissionData.language}
            onChange={(e) => handleInputChange('language', e.target.value)}
            placeholder="e.g., English"
            className="form-input"
          />
        </div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="submission-step">
      <h3>File Upload</h3>

      <div
        className={`upload-zone ${dragActive ? 'drag-active' : ''}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="video/*"
          onChange={(e) => handleFileUpload('video', e.target.files)}
          className="hidden"
        />

        {submissionData.files.video ? (
          <div className="file-preview">
            <CheckCircle size={48} className="text-green-500" />
            <h4>{submissionData.files.video.name}</h4>
            <p>{(submissionData.files.video.size / (1024 * 1024)).toFixed(2)} MB</p>
          </div>
        ) : (
          <div className="upload-prompt">
            <Upload size={48} />
            <h4>Drop your video file here or click to browse</h4>
            <p>Accepted formats: {contest.acceptedFormats.join(', ')}</p>
            <p>Maximum duration: {contest.maxDuration}</p>
          </div>
        )}
      </div>

      <div className="additional-files">
        <h4>Additional Files (Optional)</h4>

        <div className="file-upload-grid">
          <div className="file-upload-item">
            <label>Poster Image</label>
            <input
              ref={posterInputRef}
              type="file"
              accept="image/*"
              onChange={(e) => handleFileUpload('poster', e.target.files)}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => posterInputRef.current?.click()}
              className="file-upload-btn"
            >
              <Image size={20} />
              {submissionData.files.poster ? 'Change Poster' : 'Upload Poster'}
            </button>
          </div>

          <div className="file-upload-item">
            <label>Production Stills</label>
            <input
              ref={stillsInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={(e) => handleFileUpload('stills', e.target.files)}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => stillsInputRef.current?.click()}
              className="file-upload-btn"
            >
              <Image size={20} />
              Upload Stills
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="submission-step">
      <h3>Credits & Details</h3>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="director">Director *</label>
          <input
            type="text"
            id="director"
            value={submissionData.director}
            onChange={(e) => handleInputChange('director', e.target.value)}
            placeholder="Director name"
            className="form-input"
          />
        </div>
        <div className="form-group">
          <label htmlFor="productionYear">Production Year *</label>
          <input
            type="text"
            id="productionYear"
            value={submissionData.productionYear}
            onChange={(e) => handleInputChange('productionYear', e.target.value)}
            placeholder="2024"
            className="form-input"
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="producer">Producer</label>
          <input
            type="text"
            id="producer"
            value={submissionData.producer}
            onChange={(e) => handleInputChange('producer', e.target.value)}
            placeholder="Producer name"
            className="form-input"
          />
        </div>
        <div className="form-group">
          <label htmlFor="writer">Writer</label>
          <input
            type="text"
            id="writer"
            value={submissionData.writer}
            onChange={(e) => handleInputChange('writer', e.target.value)}
            placeholder="Writer name"
            className="form-input"
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="cast">Cast</label>
        <textarea
          id="cast"
          value={submissionData.cast}
          onChange={(e) => handleInputChange('cast', e.target.value)}
          placeholder="Main cast members"
          className="form-textarea"
          rows={3}
        />
      </div>

      <div className="form-group">
        <label htmlFor="synopsis">Synopsis</label>
        <textarea
          id="synopsis"
          value={submissionData.synopsis}
          onChange={(e) => handleInputChange('synopsis', e.target.value)}
          placeholder="Detailed synopsis of your project"
          className="form-textarea"
          rows={5}
        />
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="submission-step">
      <h3>Review & Submit</h3>

      <div className="submission-summary">
        <h4>Submission Summary</h4>
        <div className="summary-item">
          <strong>Title:</strong> {submissionData.title}
        </div>
        <div className="summary-item">
          <strong>Category:</strong> {submissionData.category}
        </div>
        <div className="summary-item">
          <strong>Director:</strong> {submissionData.director}
        </div>
        <div className="summary-item">
          <strong>Duration:</strong> {submissionData.duration || 'Not specified'}
        </div>
        <div className="summary-item">
          <strong>Video File:</strong> {submissionData.files.video?.name || 'Not uploaded'}
        </div>
        <div className="summary-item">
          <strong>Contest:</strong> {contest.title}
        </div>
        <div className="summary-item">
          <strong>Deadline:</strong> {new Date(contest.deadline).toLocaleDateString()}
        </div>
      </div>

      <div className="submission-terms">
        <h4>Terms & Conditions</h4>
        <div className="terms-content">
          <p>By submitting your work, you agree to:</p>
          <ul>
            <li>The contest rules and guidelines</li>
            <li>Allow screening of your work for judging purposes</li>
            <li>Confirm you have all necessary rights to submit this work</li>
            <li>Accept the judges' decisions as final</li>
          </ul>
        </div>
        <label className="checkbox-label">
          <input type="checkbox" required />
          <span>I agree to the terms and conditions</span>
        </label>
      </div>
    </div>
  );

  return (
    <div className="submission-page">
      <Navigation />

      <div className="submission-container">
        <motion.div
          className="submission-header"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1>Submit to {contest.title}</h1>
          <p>Complete the form below to submit your work to this contest</p>
          <div className="contest-info">
            <div className="info-item">
              <Calendar size={16} />
              <span>Deadline: {new Date(contest.deadline).toLocaleDateString()}</span>
            </div>
            <div className="info-item">
              <Clock size={16} />
              <span>Max Duration: {contest.maxDuration}</span>
            </div>
          </div>
        </motion.div>

        <div className="submission-progress">
          <div className="progress-steps">
            {[1, 2, 3, 4].map(step => (
              <div
                key={step}
                className={`progress-step ${currentStep >= step ? 'active' : ''} ${currentStep > step ? 'completed' : ''}`}
              >
                <div className="step-number">{step}</div>
                <div className="step-label">
                  {step === 1 && 'Basic Info'}
                  {step === 2 && 'Upload Files'}
                  {step === 3 && 'Credits'}
                  {step === 4 && 'Review'}
                </div>
              </div>
            ))}
          </div>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${(currentStep / 4) * 100}%` }}
            />
          </div>
        </div>

        {errors.length > 0 && (
          <motion.div
            className="error-messages"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            {errors.map((error, index) => (
              <div key={index} className="error-item">
                <AlertCircle size={16} />
                <span>{error}</span>
              </div>
            ))}
          </motion.div>
        )}

        <motion.div
          className="submission-form"
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          {currentStep === 1 && renderStep1()}
          {currentStep === 2 && renderStep2()}
          {currentStep === 3 && renderStep3()}
          {currentStep === 4 && renderStep4()}
        </motion.div>

        <div className="submission-actions">
          {currentStep > 1 && (
            <button
              type="button"
              onClick={prevStep}
              className="btn-secondary"
            >
              Previous
            </button>
          )}

          {currentStep < 4 ? (
            <button
              type="button"
              onClick={nextStep}
              className="btn-primary"
            >
              Next
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              disabled={loading}
              className="btn-primary"
            >
              {loading ? 'Submitting...' : 'Submit Project'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default SubmissionForm;