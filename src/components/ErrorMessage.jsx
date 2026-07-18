function ErrorMessage({ message }) {
  return (
    <div className="error-state" role="alert">
      <p>{message}</p>
    </div>
  );
}

export default ErrorMessage;
