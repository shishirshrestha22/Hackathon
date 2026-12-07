from .main import app
from .academics import router
from .intelligence import router as intelligence

app.include_router(router)
app.include_router(intelligence)
