import Logo from '../../assets/logo.png';
const Header = () => {
  return (
    <div>
        <h1>Header</h1>
      <img src={Logo} alt="logo-dev-movies" style={{ width: 500 }} />
    </div>
  );
};

export default Header;
