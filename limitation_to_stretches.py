# Limitation_To_Stretch Dictionary
# Flags scan measurements into limitations, then into stretches

LIMITATION_TO_STRETCHES = { # Shows the limitation that each joint and stretches corresponds to. 
    "limited_knee_extension": {
        "joint": "knee",
        "stretches": ["Hamstring stretch lying down", "Wall calf stretch"],
    },
    "limited_hip_extension": { 
        "joint": "hip",
        "stretches": ["Half-kneeling hip flexor stretch", "Supine hip flexor stretch"],
    },
    "limited_ankle_dorsiflexion": {
        "joint": "ankle",
        "stretches": ["Wall calf stretch", "Bent-knee calf stretch"],
    },
    "limited_hip_flexion": {
        "joint": "hip",
        "stretches": ["Single knee-to-chest stretch", "Piriformis stretch"],
    },
    "limited_knee_flexion": {
        "joint": "knee",
        "stretches": ["Standing quad stretch", "Knee flexion stretch while sitting"],
    },
    "limited_hamstring_flexibility": {
        "joint": "hip",
        "stretches": ["Hamstring stretch lying down", "Door frame hamstring stretch"],
    },
}

STRETCH_AMOUNTS = { # Shows how many seconds to hold each stretch for and how many times to repeat said stretch.
    # Hip
    "Single knee-to-chest stretch": {"hold_seconds": 30, "repeats": 3},
    "Piriformis stretch": {"hold_seconds": 30, "repeats": 3},
    # Hip flexor
    "Half-kneeling hip flexor stretch": {"hold_seconds": 30, "repeats": 3},
    "Supine hip flexor stretch": {"hold_seconds": 30, "repeats": 3},
    # Front of the thigh
    "Standing quad stretch": {"hold_seconds": 30, "repeats": 3},
    "Knee flexion stretch while sitting": {"hold_seconds": 30, "repeats": 3},
    # Hamstring
    "Hamstring stretch lying down": {"hold_seconds": 30, "repeats": 4},
    "Door frame hamstring stretch": {"hold_seconds": 30, "repeats": 4},
    # Calf
    "Wall calf stretch": {"hold_seconds": 30, "repeats": 2},
    "Bent-knee calf stretch": {"hold_seconds": 30, "repeats": 2},
}

FLAGS_TO_LIMITATION = { # Shows which limitation each flagged measurement points to.
    # Hip
    "left.hip": {"low": "limited_hip_extension"},
    "right.hip": {"low": "limited_hip_extension"},
    "squat.hipFlexion": {"low": "limited_hip_flexion"},
    "toeTouch.hipFlexion": {"low": "limited_hamstring_flexibility"},
    # Knee
    "left.knee": {"low": "limited_knee_extension"},
    "right.knee": {"low": "limited_knee_extension"},
    "squat.kneeFlexion": {"low": "limited_knee_flexion"},
    # Ankle
    "kneeToWall.distanceCm": {"low": "limited_ankle_dorsiflexion"},
    "kneeToWall.shinTilt": {"low": "limited_ankle_dorsiflexion"},
    "kneeToWall.heelLift": {"high": "limited_ankle_dorsiflexion"},
    "squat.ankleDorsiflexion": {"low": "limited_ankle_dorsiflexion"},
    "squat.heelLift": {"high": "limited_ankle_dorsiflexion"},
}
