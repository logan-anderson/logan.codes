import classNames from "classnames";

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
      style={{
        outline: 0,
      }}
      onClick={clickAction}
      className={classNames(
        "py-2 px-4 m-2 border border-blue-500 rounded-full",
        {
          "bg-transparent text-blue-700": !active,
          "bg-blue-500 text-white": active,
        }
      )}
    >
      {children}
    </button>
  );
};

export default ToggleButton;
