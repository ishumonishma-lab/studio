# Firebase Studio

import matplotlib.pyplot as plt

def generate_tips(category):
    """Generates personalized health tips based on the BMI category."""
    tips = {
        "Underweight": (
            "Consult a doctor or dietitian. Focus on nutrient-dense foods "
            "and healthy calorie intake. Incorporate strength training to build muscle mass."
        ),
        "Normal weight": (
            "Maintain your current healthy habits! Focus on a balanced diet, "
            "regular physical activity (aim for 150 minutes of moderate exercise per week), "
            "and good sleep hygiene."
        ),
        "Overweight": (
            "Focus on moderate weight loss through a balanced diet (reducing "
            "processed foods and sugary drinks) and increasing physical activity. "
            "Consult a healthcare professional for a tailored plan."
        ),
        "Obese": (
            "Seek professional medical advice for a structured weight management plan. "
            "Small, consistent changes to diet and exercise are key. Focus on "
            "sustainable lifestyle changes for long-term health benefits."
        ),
    }
    return tips.get(category, "Error: Unknown BMI category.")


def bmi_calculator(weight, height):
    """Calculates BMI, determines category, generates tips, and plots a graph."""

    if weight <= 0 or height <= 0:
        return "Please provide positive values for weight (kg) and height (m)."

    # BMI Calculation
    # Formula: weight (kg) / height (m)^2
    bmi = weight / (height ** 2)
    result = f"For a weight of {weight} kg and height of {height} m, the BMI is: {bmi:.2f}\n"

    # Determine BMI category
    if bmi < 18.5:
        category = "Underweight"
    elif 18.5 <= bmi < 25:
        category = "Normal weight"
    elif 25 <= bmi < 30:
        category = "Overweight"
    else:
        category = "Obese"

    result += f"This is considered: {category}\n"
    
    # Generate Personalized Tips
    tips = generate_tips(category)
    result += f"\n--- AI-Powered Health Advice ---\n{tips}"

    ## Plotting the BMI
    
    # Data for the graph: Using upper boundaries and labels for a more representative plot
    categories = ["Underweight (<18.5)", "Normal (18.5-24.9)", "Overweight (25-29.9)", "Obese (30+)"]
    # We use the upper bound of the range for bar positioning/labeling, but the visualization 
    # focuses on where the user's BMI falls.
    
    # Defining the thresholds for visualization segments
    bmi_segments = [0, 18.5, 25, 30, 45] # 45 is just an arbitrary max for the plot
    colors = ['lightblue', 'lightgreen', 'gold', 'lightcoral']

    plt.figure(figsize=(10, 5))
    
    # Create segmented bars to represent the BMI ranges
    for i in range(len(bmi_segments) - 1):
        plt.barh(
            y=[0], 
            width=bmi_segments[i+1] - bmi_segments[i], 
            left=bmi_segments[i], 
            height=1, 
            color=colors[i],
            label=categories[i]
        )
    
    # Mark the user's BMI with a vertical dashed line
    plt.axvline(x=bmi, color='black', linestyle='--', linewidth=3, label=f'Your BMI: {bmi:.2f}')
    
    plt.yticks([]) # Hide the y-axis ticks
    plt.xlabel('Body Mass Index (BMI)')
    plt.title('Your BMI Category')
    plt.xlim(0, max(45, bmi + 5)) # Set x-axis limit
    plt.legend(loc='upper right')
    plt.grid(axis='x', linestyle=':')
    
    plt.tight_layout()
    plt.savefig("bmi_chart.png")
    plt.close() # Close the plot figure to free memory

    return result

# -----------------
## Example Usage:
# -----------------

# Example 1: Normal Weight
weight_kg_1 = 70.0
height_m_1 = 1.75
print("--- Result 1 (Normal Weight) ---")
print(bmi_calculator(weight_kg_1, height_m_1))

print("\n" + "="*50 + "\n")

# Example 2: Overweight
weight_kg_2 = 90.0
height_m_2 = 1.80
print("--- Result 2 (Overweight) ---")
print(bmi_calculator(weight_kg_2, height_m_2))
