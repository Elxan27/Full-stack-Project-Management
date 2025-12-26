function Welcome({name, surname}) {
  return (
    <h1>
        Hello, {name} {surname}
    </h1>
  );
}

export default Welcome;

/*
function Welcome(props) {
  return (
    <h1>
        Hello, {props.name} {props.surname}
    </h1>
  );
}

export default Welcome;
*/