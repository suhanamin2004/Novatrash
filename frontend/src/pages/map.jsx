import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-routing-machine";
import "leaflet-routing-machine/dist/leaflet-routing-machine.css";
import truck from "./truck.png";
import AdminHeader from "./corporation/corpHeader";
import "./css/AdminHeader.css";
import { useNavigate } from "react-router-dom";




export default function Map({ user }) {
  const mapRef = useRef(null);
  const routingRef = useRef(null);
  const markerRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
  if (!user || mapRef.current) return;

  mapRef.current = L.map("map", { zoomControl: false }).setView(
    [user.latitude, user.longitude],
    13
  );
}, [user]);


  useEffect(() => {
    

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© SegreTech",
    }).addTo(mapRef.current);

    // Destination marker
    L.marker([user.latitude, user.longitude]).addTo(mapRef.current);

    // Bike icon
    const bikeIcon = L.icon({
      iconUrl: truck,
      iconSize: [45, 45],
      iconAnchor: [22, 44],
    });

    // Update location
    const updateLocation = () => {
      navigator.geolocation.getCurrentPosition((position) => {
        const { latitude, longitude } = position.coords;

        // Remove old marker
        if (markerRef.current) {
          mapRef.current.removeLayer(markerRef.current);
        }

        markerRef.current = L.marker([latitude, longitude], {
          icon: bikeIcon,
        }).addTo(mapRef.current);

        // Remove old route
        if (routingRef.current) {
          mapRef.current.removeControl(routingRef.current);
        }

        routingRef.current = L.Routing.control({
          waypoints: [
            L.latLng(latitude, longitude),
            L.latLng(user.latitude, user.longitude),
          ],
          routeWhileDragging: false,
          addWaypoints: false,
          draggableWaypoints: false,
          createMarker: () => null,
          lineOptions: {
            styles: [{ color: "blue", weight: 5, opacity: 0.7 }],
          },
          show:false,
          collapsible:true,
        }).addTo(mapRef.current);
      });
    };

    updateLocation();
    const interval = setInterval(updateLocation, 3000);

    return () => {
      clearInterval(interval);
      mapRef.current.remove();
    };
  }, [user]);

  return (
    <>
       <nav className="glass-header" style={{zIndex:1000}}>
      {/* LEFT: LOGO SECTION */}
      <div className="header-left" onClick={() => navigate("/corporation/home")}>
        <img src="/NovaTrash1.png" alt="Logo" className="nav-logo" />
        <span className="brand-name">Nova<span className="accent-text">Trash</span></span>
      </div>
      
    

      {/* RIGHT: ACTION SECTION */}
      <div className="header-right">
        <button className="logout-pill" onClick={() => navigate("/corporation/dashboard")}>
          <i className="fa fa-sign-out"></i> BACK
        </button>
      </div>
    </nav>

      <div id="map" style={{ height: "100vh", width: "100%" }} />

      <div className="footer">
        <button className="btn" onClick={() => window.history.back()}>
          HOME
        </button>
      </div>
    </>
  );
}
