import { useRef, useState } from 'react'
import Webcam from 'react-webcam'

const MAX_PHOTOS = 5
const MIN_PHOTOS = 3

export default function Onboarding() {
  const webcamRef = useRef<Webcam>(null)
  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const [license, setLicense] = useState('')
  const [photos, setPhotos] = useState<string[]>([])
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  function capturePhoto() {
    const screenshot = webcamRef.current?.getScreenshot()
    if (screenshot) setPhotos(prev => [...prev, screenshot])
  }

  function removePhoto(index: number) {
    setPhotos(prev => prev.filter((_, i) => i !== index))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (photos.length < MIN_PHOTOS) {
      setErrorMsg(`Please capture at least ${MIN_PHOTOS} photos.`)
      return
    }

    setStatus('loading')
    setErrorMsg('')

    const formData = new FormData()
    formData.append('name', name)
    formData.append('company', company)
    formData.append('license', license)
    for (const photo of photos) {
      const blob = await fetch(photo).then(r => r.blob())
      formData.append('faceImages', blob, 'face.jpg')
    }

    try {
      const res = await fetch('/api/onboarding', { method: 'POST', body: formData })
      if (!res.ok) throw new Error(await res.text())
      setStatus('success')
    } catch (err: any) {
      setErrorMsg(err.message || 'Something went wrong.')
      setStatus('error')
    }
  }

  if (status === 'success') {
    return <div className="success-msg">Onboarding complete! User has been registered.</div>
  }

  return (
    <div className="page">
      <h1>User Onboarding</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name</label>
          <input value={name} onChange={e => setName(e.target.value)} required placeholder="Full name" />
        </div>
        <div className="form-group">
          <label>Company</label>
          <input value={company} onChange={e => setCompany(e.target.value)} required placeholder="Company name" />
        </div>
        <div className="form-group">
          <label>License</label>
          <input value={license} onChange={e => setLicense(e.target.value)} required placeholder="License number" />
        </div>

        <div className="camera-section">
          <p>Face Photos ({photos.length}/{MAX_PHOTOS} — minimum {MIN_PHOTOS})</p>
          <Webcam
            ref={webcamRef}
            screenshotFormat="image/jpeg"
            width="100%"
            videoConstraints={{ facingMode: 'user' }}
          />
          <button
            type="button"
            className="btn-secondary"
            onClick={capturePhoto}
            disabled={photos.length >= MAX_PHOTOS}
          >
            Capture Photo
          </button>
        </div>

        {photos.length > 0 && (
          <div className="photo-previews">
            {photos.map((photo, i) => (
              <div key={i} className="photo-preview">
                <img src={photo} alt={`capture ${i + 1}`} />
                <button type="button" onClick={() => removePhoto(i)}>✕</button>
              </div>
            ))}
          </div>
        )}

        {errorMsg && <p className="error-msg">{errorMsg}</p>}

        <button type="submit" className="btn-primary" style={{ width: '100%' }} disabled={status === 'loading'}>
          {status === 'loading' ? 'Submitting...' : 'Submit'}
        </button>
      </form>
    </div>
  )
}
