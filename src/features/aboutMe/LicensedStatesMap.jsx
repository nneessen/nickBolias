import React, { useState } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  Annotation,
} from "react-simple-maps";
import { Tooltip } from "react-tooltip";
import { AgentProfile } from "../../constants/agentProfile";
import InfoModal from "../../ui/InfoModal";

const geoUrl = "https://cdn.jsdelivr.net/npm/us-atlas@3/states-10m.json";

const LicensedStatesMap = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedStateInfo, setSelectedStateInfo] = useState(null);

  const isLicensed = (stateName) =>
    AgentProfile.statesLicensed.some((state) => state.state === stateName);

  const getLicenseInfo = (stateName) => {
    return AgentProfile.statesLicensed.find(
      (state) => state.state === stateName,
    );
  };

  const handleStateClick = (stateName) => {
    const licenseInfo = getLicenseInfo(stateName);
    if (licenseInfo) {
      setSelectedStateInfo({
        state: stateName,
        stateLicenseNumber: licenseInfo.stateLicenseNumber,
        licenseImage: licenseInfo.licenseImage,
        npn: AgentProfile.npn,
      });
      setModalOpen(true);
    } else {
      alert(`${AgentProfile.firstName} is not licensed in ${stateName}`);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>Licensed States</h2>
      <p>
        Hover over a state to see if {AgentProfile.firstName} is licensed there.
      </p>
      <ComposableMap projection="geoAlbersUsa" width={800} height={600}>
        <Geographies geography={geoUrl}>
          {({ geographies }) =>
            geographies.map((geo) => {
              const stateName = geo.properties.name;
              const licensed = isLicensed(stateName);
              const licenseInfo = licensed ? getLicenseInfo(stateName) : null;

              // Ensure the centroid exists before rendering the Annotation
              const centroid = geo.properties.centroid;

              return (
                <React.Fragment key={geo.rsmKey}>
                  <Geography
                    geography={geo}
                    onMouseEnter={() =>
                      Tooltip.show(
                        `${AgentProfile.firstName} is licensed in ${stateName}`,
                      )
                    }
                    onMouseLeave={() => Tooltip.hide()}
                    onClick={() => handleStateClick(stateName)}
                    style={{
                      default: {
                        fill: licensed ? "#22c55e" : "#d1d5db",
                        stroke: "#FFF",
                        strokeWidth: 0.5,
                        outline: "none",
                      },
                      hover: {
                        fill: licensed ? "#16a34a" : "#9ca3af",
                        outline: "none",
                      },
                      pressed: {
                        fill: licensed ? "#15803d" : "#6b7280",
                        outline: "none",
                      },
                    }}
                  />
                  {centroid && (
                    <Annotation
                      subject={[centroid[0], centroid[1]]}
                      dx={0}
                      dy={0}
                      connectorProps={{
                        stroke: "#FF5722",
                        strokeWidth: 1,
                        strokeLinecap: "round",
                      }}
                    >
                      <text
                        x={-4}
                        y={2}
                        fontSize={10}
                        textAnchor="middle"
                        style={{ fill: "#333", fontWeight: "bold" }}
                      >
                        {stateName}
                      </text>
                    </Annotation>
                  )}
                </React.Fragment>
              );
            })
          }
        </Geographies>
      </ComposableMap>
      {/* Info Modal for displaying license information */}
      <InfoModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        stateInfo={selectedStateInfo}
      />
    </div>
  );
};

export default LicensedStatesMap;
