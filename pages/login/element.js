import styled from "styled-components";

export const Wrapper = styled.div`
  display: grid;
  justify-content: center;
  margin-top: 5%;
  margin-bottom: 5%;
`;

export const LoginContainer = styled.div`
  display: grid;
  width: 400px;
  padding: 8% 8%;
  border: 1px solid #d0d5dd;
  border-radius: 20px;
  .gap-5 {
    margin: 3% 0;
  }
  .custom-purple {
    border: 1px solid #625adf;
    border-radius: 40px;
    background-color: #625adf;
    color: white;
  }
`;
