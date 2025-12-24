const Service = () => {
  return (
    <>
      <div className="service-block">
        <div className="container">
          <div className="main-service">
            <div className="service-inner">
              <div className="service-inner-main">
                <div className="service-icon">
                  <img src="./assets/image/2.png" alt="features-1" />
                </div>
                <div className="service-content">
                  <strong>free shipping</strong>
                  <p>On all us order above $100</p>
                </div>
              </div>
            </div>
            <div className="service-inner">
              <div className="service-inner-main">
                <div className="service-icon">
                  <img src="./assets/image/3.png" alt="money-back" />
                </div>
                <div className="service-content">
                  <strong>Secure Payment</strong>
                  <p>Secure payment with PEV</p>
                </div>
              </div>
            </div>
            <div className="service-inner">
              <div className="service-inner-main">
                <div className="service-icon">
                  <img src="./assets/image/4.png" alt="free-shipping" />
                </div>
                <div className="service-content">
                  <strong>Refund Policy</strong>
                  <p>Return within 30 days</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default Service;
