# rules.py
# This file holds the "judgment" of the app - the healthy ranges for every
# angle the frontend scan measures. main.py imports this and flags anything
# outside its range as a limitation.
# --> NOTE: Toe Touch is the only mobility test I need to complete here, I'm still trying to find 
# data to support it's data.

BASELINE_RANGES = {
    # Shoulders and Hips (front and back).
    "front.shoulderTilt":   (-5, 5),
    "front.hipTilt":        (-5.6, 5.6), 
    "back.shoulderTilt":    (-5, 5), 
    "back.hipTilt":         (-5.6, 5.6), 
    # Knee (front and back).
    "front.leftKneeAlign":  (172, 183), 
    "front.rightKneeAlign": (172, 183), 
    "back.leftKneeAlign":   (172, 183),
    "back.rightKneeAlign":  (172, 183),
    # Left and Right Sides.
    "left.hip":             (170, 180), 
    "right.hip":            (170, 180),
    "left.knee":            (170, 180), 
    "right.knee":           (170, 180),
    "left.ankle":           (58, 83),  
    "right.ankle":          (58, 83), 
}

MOBILITY_TEST_RANGES = {
    # For Knee-To-Wall Ranges (Physiotutors, Springer).
    "kneeToWall.distanceCm": {"floor_range": 8},
    "kneeToWall.shinTilt": {"floor_range": 30},
    "kneeToWall.heelLift": {"ceiling_range": 5},

    # For Deep Squat Ranges (Journal of Sports Science & Medicine, Zawadka).
    "squat.hipFlexion": {"floor_range": 74},
    "squat.kneeFlexion": {"floor_range": 88},
    "squat.ankleDorsiflexion": {"floor_range": 17},
    "squat.heelLift": {"ceiling_range": 5},
    # heel in agngles (physiopedia).

    # For Toe Touch Ranges , found supported ranges but Provisional Need to finish , maybe use volunteer data data to finish.
    "toeTouch.hipFlexion": {"floor_range": 48},
    "toeTouch.kneeFlexion": {"ceiling_range": 10},
    "toeTouch.lowerBackFlexion": {"floor_range": 44}, # (MystPhysio)
}

def check_baseline(key, value):
    # Says how one standing measurement compares to its healthy range.
    # Returns "ok", "low", "high", or None if we have no range for it.
    rng = BASELINE_RANGES.get(key)
    if rng is None:
        return None
    low, high = rng
    if value < low:
        return "low"
    if value > high:
        return "high"
    return "ok"
