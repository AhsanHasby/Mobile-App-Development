import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
    Image,
    ScrollView,
    Text,
    View,
} from "react-native";

export default function MealDetails() {

    const { id } = useLocalSearchParams();

    const [meal, setMeal] = useState<any>(null);
    const [status, setStatus] = useState(true);

    const fetchMeal = async () => {
        try {
            const response = await fetch(
                `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
            );

            const data = await response.json();

            console.log(data);

            setMeal(data.meals[0]);

        } catch (error) {
            console.log("Error fetching meal:", error);
        } finally {
            setStatus(false);
        }
    };

    useEffect(() => {
        if (id) {
            fetchMeal();
        }
    }, [id]);

    if (status) {
        return (
            <View>
                <Text>Meal Loading...</Text>
            </View>
        );
    }

    if (!meal) {
        return (
            <View>
                <Text>Meal not found</Text>
            </View>
        );
    }

    return (
        <ScrollView>

            <Image
                source={{ uri: meal.strMealThumb }}
                style={{
                    width: "100%",
                    height: 300,
                }}
            />

            <Text
                style={{
                    fontSize: 25,
                    fontWeight: "bold",
                    margin: 10,
                }}
            >
                {meal.strMeal}
            </Text>

            <Text style={{ margin: 10 }}>
                Category: {meal.strCategory}
            </Text>

            <Text style={{ margin: 10 }}>
                Area: {meal.strArea}
            </Text>

            <Text
                style={{
                    fontSize: 20,
                    fontWeight: "bold",
                    margin: 10,
                }}
            >
                Instructions
            </Text>

            <Text
                style={{
                    margin: 10,
                    marginBottom: 20,
                }}>
                {meal.strInstructions}
            </Text>

        </ScrollView>
    );
}