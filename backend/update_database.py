from sqlalchemy import inspect, text
from app.database import engine

# Check existing columns
inspector = inspect(engine)

existing_columns = {
    column["name"]
    for column in inspector.get_columns("cv_analyses")
}

# Add new columns if they don't exist
with engine.begin() as connection:

    if "language" not in existing_columns:
        connection.execute(
            text("ALTER TABLE cv_analyses ADD COLUMN language VARCHAR(10)")
        )

    if "nlp_analysis" not in existing_columns:
        connection.execute(
            text("ALTER TABLE cv_analyses ADD COLUMN nlp_analysis TEXT")
        )

print("Database updated successfully!")