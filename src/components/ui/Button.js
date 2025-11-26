
export default function Button({ children, variant='solid' }) {
  return (
    <button className={variant === 'orange' ? 'btn-orange' : 'btn-solid'}>
      {children}
    </button>
  );
}
