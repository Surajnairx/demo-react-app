/* eslint-disable react/prop-types */
const Component = (props) => {
  return (
    <div>
      <p>Hello,{props.name}</p>
      <p>You are {props.age} years old</p>
    </div>
  );
};

export default Component;
