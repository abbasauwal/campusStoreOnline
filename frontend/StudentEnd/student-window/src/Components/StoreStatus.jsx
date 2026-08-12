import { useEffect } from "react";
import { useState } from "react";
import "./StoreStatusStyle.css"

const StoreStatus = ({ darkMode, setDarkMode }) => {
  const [lastUpdate, setLastUpdate] = useState(null);
  useEffect(() => {
    const storageKey = "lastUpdated";
    const previousUpdate = localStorage.getItem(storageKey);

    if (previousUpdate) {
      setLastUpdate(previousUpdate);
    }

    const now = new Date().toISOString();
    localStorage.setItem(storageKey, now);
    if (!previousUpdate) {
      setLastUpdate(now);
    }
  }, []);

  return (
    <>
      <div className="all">
          <div className="Heading">
            <div className="left">
                <h3>Store Status</h3>
                {lastUpdate && (
                  <p className="last-update">
                    🔃 last updated {new Date(lastUpdate).toLocaleString()}
                  </p>
                )}
            </div>
            <div className="history">
                <a href="#">View status history ➡️</a>
            </div>
          </div>
          <div className="Boxes">
              <div className="box">
                <div className="icon"></div>
                <div className="text">
                    <h4>Store</h4>
                    <h3>Open</h3>
                    <p>Closing 3PM</p>
                </div>
              </div>
              <div className="box">
                <div className="icon"></div>
                <div className="text">
                    <h4>Crowd-Level</h4>
                    <h3>Moderate</h3>
                    <p>Not too busy</p>
                </div>
              </div>
              <div className="box">
                <div className="icon"></div>
                <div className="text">
                    <h4>Power</h4>
                    <h3>Available</h3>
                </div>
              </div>
              <div className="box">
                <div className="icon"></div>
                <div className="text">
                    <h4>Network</h4>
                    <h3>Good</h3>
                </div>
              </div>
          </div>
      </div>
    </>
  );
};

export default StoreStatus;
