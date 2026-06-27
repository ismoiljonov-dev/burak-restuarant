import React from 'react'

const address = () => {
    return (
<div style={{ textAlign: 'center', padding: '40px 0' }}>
      <h2>Our address</h2>
      
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d755.6663033597149!2d72.35986932655325!3d40.74739165271511!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38bced630e0f4795%3A0xf72460c2369068a8!2sDigital%20City!5e0!3m2!1suz!2s!4v1779256080494!5m2!1suz!2s"
        width="100%"
        height="450"
        style={{ border: 0, borderRadius: '12px', marginTop: '20px', maxWidth: '1000px' }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Our Location"
      ></iframe>
    </div>
    )
}

export default address


