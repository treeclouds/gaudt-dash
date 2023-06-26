import styled from "styled-components";

export const Wrapper = styled.div`
  display: grid;

  padding: 5% 2%;
`;

export const ContentWrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  column-gap: 1rem;

  padding: 2% 2%;
  border-radius: 25px;
  background-color: ${(props) => props.color};
`;

export const CardItem = styled.div`
  display: grid;

  padding: 5%;

  border-radius: 12px;
  border: ${(props) =>
    props.disable ? "1px solid #D0D5DD" : "1px solid #D0D5DD"};
  background: ${(props) => (props.disable ? "#F2F4F7" : "#FFF")};

  .header-section {
    grid-template-columns: 1fr 1fr;
  }
  .square {
    border-radius: 6px;
    border: ${(props) => (props.disable ? "#D0D5DD" : "1px solid #5932EA")};
    background: ${(props) =>
      props.disable ? "#D0D5DD" : "rgba(98, 90, 223, 0.20)"};
    width: 58px;
    height: 58px;
  }
  .header-card {
    display: grid;
    grid-template-columns: auto 10%;
    margin-bottom: 1rem;
  }
  .title-card {
    min-height: 50px;
    margin-bottom: 1rem;
  }
  .footer-card {
    color: #667085;
  }
  .btn-trial {
    border-radius: 40px;
    border: 1px solid var(--primary-400, #514abc);
    background: var(--gray-50, #f9fafb);
    box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.05);
    padding: 5% 20%;
    color: #403a99;
  }
`;
