export const Footer = () => {
  return (
    <footer>
      <div className="wrap">
        <p>Implicit Security is a trading name of Nekura Systems Inc.</p>
        <p>Holdbound and Proofbound are in development; names subject to trademark clearance.</p>
        <p className="copyright">&copy; {new Date().getFullYear()} Nekura Systems Inc. All rights reserved.</p>
      </div>
    </footer>
  );
};
