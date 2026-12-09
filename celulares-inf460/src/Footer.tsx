interface FooterProps {
  message: string;
}

function Footer({ message }: FooterProps) {
  return (
    <footer className="site-footer">
      <p>{message}</p>
    </footer>
  );
}

export default Footer;