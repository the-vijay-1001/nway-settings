
import React from "react";
import PropTypes from "prop-types";
import Tooltip from "@mui/material/Tooltip";
import IconButton from "@mui/material/IconButton";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

const BackButton = ({
    placement = "top",
    title = "Back",
    disabled = false,
    onClick,
    className = "",
}) => {
    const handleClick = onClick || (() => window.history.back());

    return (
        <Tooltip title={title} placement={placement} arrow>
            <span>
                <IconButton
                    onClick={handleClick}
                    disabled={disabled}
                    size="small"
                    className={className}
                    sx={{
                        backgroundColor: "#e5e7eb",
                        "&:hover": {
                            backgroundColor: "#e5e7eb",
                        },
                    }}
                >
                    <ArrowBackIcon fontSize="small" />
                </IconButton>
            </span>
        </Tooltip>
    );
};

BackButton.propTypes = {
    placement: PropTypes.oneOf(["top", "bottom", "left", "right"]),
    title: PropTypes.string,
    disabled: PropTypes.bool,
    onClick: PropTypes.func,
    className: PropTypes.string,
};

export default BackButton;