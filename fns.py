import math

def logarithmic_sort(messages):
    search_response = messages[-1]["message"].get("search_results", [])
    
    # Calcular score para cada lugar
    sorted_places = []
    for place in search_response:
        rating = place.get("rating", 0)
        reviews = place.get("user_ratings_total", 0)
        score = rating * math.log10(reviews + 1)
        sorted_places.append({**place, "_score": score})
        print(place.get("name", ""), score)
    
    # Ordenar y tomar TOP 6
    sorted_places = sorted(sorted_places, key=lambda x: x["_score"], reverse=True)[:10]
    return {"sorted_results": sorted_places}


def filter_curated_results(messages):
    # Obtener el último mensaje del logarithmic_sorter
    sorted_results = []
    for msg in reversed(messages):
        if msg.get("source") == "logarithmic_sorter":
            sorted_results = msg.get("message", {}).get("sorted_results", [])
            break

    # Obtener el último mensaje del curator
    curated_names = []
    for msg in reversed(messages):
        if msg.get("source") == "curator":
            curated_names = msg.get("message", {}).get("curated_places", [])
            break

    # Filtrar y limitar a 3 lugares
    filtered_places = [
        place for place in sorted_results
        if place.get("name", "").lower() in [name.lower() for name in curated_names]
    ][:3]

    return {"filtered_results": filtered_places}