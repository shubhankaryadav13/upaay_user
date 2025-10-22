import React, { useState } from 'react';
import { RecaptchaVerifier, signInWithPhoneNumber } from 'firebase/auth';
import { auth } from '../../firebase.config';
import styled from 'styled-components';

function Signin() {
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [confirmationResult, setConfirmationResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const sendOTP = async () => {
    if (!phone) return alert('Enter phone number');
    setLoading(true);

    window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
      size: 'invisible',
      callback: (response) => console.log('reCAPTCHA solved'),
    });

    try {
      const result = await signInWithPhoneNumber(auth, `+91${phone}`, window.recaptchaVerifier);
      setConfirmationResult(result);
      alert('OTP sent!');
    } catch (err) {
      alert(err.message);
      console.error(err);
    }
    setLoading(false);
  };

  const verifyOTP = async () => {
    if (!otp || !confirmationResult) return alert('Enter OTP');
    setLoading(true);
    try {
      const result = await confirmationResult.confirm(otp);
      const user = result.user;
      alert('Signed in successfully!');
      console.log(user);
      // ✅ redirect or store token as needed
    } catch (err) {
      alert('Invalid OTP');
      console.error(err);
    }
    setLoading(false);
  };

  return (
    <Wrapper>
      <Card>
        <Title>Admin Sign In</Title>

        <Input
          type="text"
          placeholder="Phone number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        {confirmationResult ? (
          <>
            <Input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />
            <Button onClick={verifyOTP} disabled={loading}>
              {loading ? 'Verifying...' : 'Verify OTP'}
            </Button>
          </>
        ) : (
          <Button onClick={sendOTP} disabled={loading}>
            {loading ? 'Sending OTP...' : 'Send OTP'}
          </Button>
        )}

        <div id="recaptcha-container" />
      </Card>
    </Wrapper>
  );
}


export default Signin;

const Wrapper = styled.div`
  min-height: 100vh;
  background: #f4f4f4;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const Card = styled.div`
  background: white;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 400px;
`;

const Title = styled.h2`
  margin-bottom: 20px;
  text-align: center;
`;

const Input = styled.input`
  width: 100%;
  padding: 12px;
  margin-bottom: 10px;
  border: 1px solid #ccc;
  border-radius: 6px;
`;

const Button = styled.button`
  width: 100%;
  padding: 12px;
  border: none;
  border-radius: 6px;
  font-weight: bold;
  color: white;
  background-color: ${(props) => (props.disabled ? '#888' : '#0e0703')};
  cursor: ${(props) => (props.disabled ? 'not-allowed' : 'pointer')};
`;
