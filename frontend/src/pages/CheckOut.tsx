import { useRef, useState } from 'react'
import Webcam from 'react-webcam'

export default function CheckOut() {
  const webcamRef = useRef<Webcam>(null)
  const [location, setLocation] = useState('')
  const [photo, setPhoto] = useState<string | null>(null)
  const [attested, setAttested] = useState(false)
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  function capturePhoto() {
    const screenshot = webcamRef.current?.getScreenshot()
    if (screenshot) setPhoto(screenshot)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!photo) {
      setErrorMsg('Please capture a photo.')
      return
    }

    setStatus('loading')
    setErrorMsg('')

    const formData = new FormData()
    formData.append('location', location)
    formData.append('attested', String(attested))
    const blob = await fetch(photo).then(r => r.blob())
    formData.append('faceImage', blob, 'face.jpg')

    try {
      const res = await fetch('/api/attendance/check-out', { method: 'POST', body: formData })
      if (!res.ok) throw new Error(await res.text())
      setStatus('success')
    } catch (err: any) {
      setErrorMsg(err.message || 'Something went wrong.')
      setStatus('error')
    }
  }

  if (status === 'success') {
    return <div className="success-msg">Checked out successfully!</div>
  }

  return (
    <div className="page">
      <h1>Check Out</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Location</label>
          <input value={location} onChange={e => setLocation(e.target.value)} required placeholder="Enter site location" />
        </div>

        <div className="camera-section">
          <p>Face Verification</p>
          {!photo ? (
            <>
              <Webcam
                ref={webcamRef}
                screenshotFormat="image/jpeg"
                width="100%"
                videoConstraints={{ facingMode: 'user' }}
              />
              <button type="button" className="btn-secondary" onClick={capturePhoto}>
                Capture Photo
              </button>
            </>
          ) : (
            <>
              <img src={photo} alt="captured" />
              <button type="button" className="btn-secondary" onClick={() => setPhoto(null)}>
                Retake
              </button>
            </>
          )}
        </div>

        <label className="attestation-check">
          <input type="checkbox" checked={attested} onChange={e => setAttested(e.target.checked)} />
          I attest that the information recorded for my shift today is accurate and complete.
        </label>

        {errorMsg && <p className="error-msg">{errorMsg}</p>}

        <button type="submit" className="btn-primary" style={{ width: '100%' }} disabled={status === 'loading'}>
          {status === 'loading' ? 'Checking out...' : 'Check Out'}
        </button>
      </form>
    </div>
  )
}
