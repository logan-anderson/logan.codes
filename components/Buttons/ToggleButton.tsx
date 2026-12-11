const ToggleButton = ({
  active,
  children,
  clickAction,
}: {
  active: Boolean;
  children: any;
  clickAction(event: React.MouseEvent<HTMLButtonElement, MouseEvent>): void;
}) => {
  return (
    <button
      type="button"
      onClick={clickAction}
      aria-pressed={Boolean(active)}
      className="nb-chip m-1.5"
    >
      {children}
    </button>
  );
};

export default ToggleButton;
