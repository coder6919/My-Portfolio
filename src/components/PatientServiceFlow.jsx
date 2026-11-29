import "../styles/patient-flow.css";

export default function PatientServiceFlow() {
  return (
    <figure className="patient-diagram">
      <div className="patient-diagram__plate">
        <div className="patient-diagram__heading">
          <span>Service flow</span>
          <span>Spring Boot</span>
        </div>
        <div className="patient-diagram__path" aria-hidden="true">
          <span className="patient-diagram__node">Patient service</span>
          <span className="patient-diagram__edge patient-diagram__edge--event">Kafka events</span>
          <span className="patient-diagram__node">Billing service</span>
          <span className="patient-diagram__edge">gRPC calls</span>
          <span className="patient-diagram__node">Analytics service</span>
        </div>
      </div>
      <figcaption>Patient service publishes Kafka events for billing. Billing and analytics communicate over gRPC.</figcaption>
    </figure>
  );
}
