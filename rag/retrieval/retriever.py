from typing import Any


class MedicalRetriever:
    """TODO: Perform semantic similarity search over indexed medical guidelines."""

    def retrieve(self, query: str, top_k: int = 5) -> list[Any]:
        """TODO: Query vector store and return top-k grounded clinical passages."""
        raise NotImplementedError("Semantic retrieval is not yet implemented.")
