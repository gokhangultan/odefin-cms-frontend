import ToggleButton from "./ToggleButton";

export default function AuthorizationItem({ title, description, checked, onChange, icon }) {
    return (
        <div className="flex justify-between items-center border border-lightBorder rounded-[12px] p-5">
            <div className="flex items-center gap-4">
                <img className="w-11 h-11" src={icon} alt="eye" />
                <div className="flex flex-col gap-1">
                    <span className="text-base text-text-main font-semibold">{title}</span>
                    <p className="text-sm text-text-light">{description}</p>
                </div>
            </div>
            <ToggleButton
                checked={checked}
                onChange={onChange}
            />

        </div>
    )
}