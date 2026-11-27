import styled from "styled-components";

export const WrapperMenu = styled.div`
  position: relative;
  z-index: 556;
  background-color: white;
  .map {
    width: 75%;
  }

  .container {
    background-color: white;
  }

  .content {
    display: flex;
    padding-top: 136px;
  }

  .navBox {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    padding: 0px;
    gap: 30px;

    margin-right: auto;
    margin-top: 20px;
    margin-left: 20px;
    width: 50%;
    height: 40px;
    /* background-color: blue; */
  }

  .navItem {
    width: 100%;
    height: 40px;
    /* background-color: blue; */
  }

  .rightContent {
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    padding: 0px;
    gap: 8px;
    width: 119px;
    height: 36px;
    margin-top: 12px;
    margin-bottom: 12px;
    margin-right: 0px;
    float: right;
  }
  .rightContent.extendedMargin {
    margin-right: 33px;
  }

  .rightContent-solo {
    display: grid;
    flex-direction: row;
    justify-content: center;
    align-items: center;

    float: right;
  }
  .btnIcon {
    display: flex;
    flex-direction: row;
    padding: 0px;
    justify-content: center;
    align-items: center;
    width: 36px;
    height: 36px;
    cursor: pointer;
    float: right;
  }

  .btn {
    box-sizing: border-box;
    display: inline-flex;
    align-items: center;
    justify-content: center;

    padding: 8px 16px;
    min-height: 36px;

    background: #625adf;
    border: 1px solid #625adf;
    border-radius: 24px;

    font-weight: 600;
    font-size: 14px;
    line-height: 20px;
    color: #ffffff;

    cursor: pointer;
    white-space: nowrap;

    margin-right: 40%;
  }
`;
