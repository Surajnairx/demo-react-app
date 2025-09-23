/* eslint-disable react/prop-types */
const Component = (props) => {
  return (
    <div>
      <p>Name: {props.title}</p>
      <p>Description:{props.description}</p>
      <img src={props.image} alt="" />
    </div>
  );
};

export default Component;
