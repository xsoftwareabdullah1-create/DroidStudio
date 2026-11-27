export interface CodeSuggestion {
  id: string;
  label: string;
  insertText: string;
  detail: string;
  documentation: string;
  type: 'composable' | 'keyword' | 'class' | 'method' | 'snippet' | 'ai';
  category: 'kotlin' | 'java' | 'compose' | 'xml' | 'android' | 'general';
  cursorOffset?: number; // offset after inserting
}

export const KOTLIN_JAVA_COMPLETIONS: CodeSuggestion[] = [
  // AI-Powered Contextual Predictions
  {
    id: 'ai-compose-counter-card',
    label: '✨ AI: Interactive Counter Card Composable',
    insertText: `@Composable\nfun CounterCard(title: String, initialCount: Int = 0) {\n    var count by remember { mutableIntStateOf(initialCount) }\n    Card(\n        modifier = Modifier.fillMaxWidth().padding(8.dp),\n        shape = RoundedCornerShape(16.dp)\n    ) {\n        Row(\n            modifier = Modifier.padding(16.dp),\n            horizontalArrangement = Arrangement.SpaceBetween,\n            verticalAlignment = Alignment.CenterVertically\n        ) {\n            Text(text = title, fontWeight = FontWeight.Bold)\n            Row(verticalAlignment = Alignment.CenterVertically) {\n                IconButton(onClick = { if (count > 0) count-- }) { Text("-") }\n                Text(text = "$count", modifier = Modifier.padding(horizontal = 8.dp))\n                IconButton(onClick = { count++ }) { Text("+") }\n            }\n        }\n    }\n}`,
    detail: 'Studio Bot AI Synthesis',
    documentation: 'AI prediction: Generates a complete stateful Material 3 counter card with increment and decrement buttons.',
    type: 'ai',
    category: 'compose'
  },
  {
    id: 'ai-toast-effect',
    label: '✨ AI: Trigger Toast on State Change',
    insertText: `val context = LocalContext.current\nLaunchedEffect(state) {\n    Toast.makeText(context, "State updated to: $state", Toast.LENGTH_SHORT).show()\n}`,
    detail: 'Studio Bot AI Contextual',
    documentation: 'AI prediction: Idiomatic LaunchedEffect coroutine to display a transient Android Toast whenever state changes.',
    type: 'ai',
    category: 'compose'
  },
  {
    id: 'ai-viewmodel-stateflow',
    label: '✨ AI: ViewModel with StateFlow Pattern',
    insertText: `class MainViewModel : ViewModel() {\n    private val _uiState = MutableStateFlow<UiState>(UiState.Loading)\n    val uiState: StateFlow<UiState> = _uiState.asStateFlow()\n\n    fun loadData() {\n        viewModelScope.launch {\n            _uiState.value = UiState.Success("Data loaded successfully")\n        }\n    }\n}`,
    detail: 'Studio Bot AI Architecture',
    documentation: 'AI prediction: Recommended Google Android Architecture pattern using private MutableStateFlow and exposed immutable StateFlow.',
    type: 'ai',
    category: 'kotlin'
  },

  // Jetpack Compose Composables
  {
    id: 'compose-composable-fun',
    label: '@Composable fun',
    insertText: '@Composable\nfun MyComposable(modifier: Modifier = Modifier) {\n    \n}',
    detail: 'Composable function declaration',
    documentation: 'Defines a UI unit in Jetpack Compose that can emit visual hierarchy.',
    type: 'composable',
    category: 'compose',
    cursorOffset: -2
  },
  {
    id: 'compose-remember-state',
    label: 'remember { mutableStateOf() }',
    insertText: 'var textState by remember { mutableStateOf("") }',
    detail: 'MutableState<T>',
    documentation: 'Creates and remembers a reactive state observable that triggers recomposition on mutation.',
    type: 'snippet',
    category: 'compose'
  },
  {
    id: 'compose-modifier-fillmaxsize',
    label: 'Modifier.fillMaxSize()',
    insertText: 'Modifier.fillMaxSize()',
    detail: 'Modifier layout size',
    documentation: 'Sizes the composable to take the maximum available dimensions bounded by incoming constraints.',
    type: 'method',
    category: 'compose'
  },
  {
    id: 'compose-modifier-padding',
    label: 'Modifier.padding(16.dp)',
    insertText: 'Modifier.padding(16.dp)',
    detail: 'Modifier layout spacing',
    documentation: 'Applies 16.dp inner/outer padding around the current element.',
    type: 'method',
    category: 'compose'
  },
  {
    id: 'compose-column',
    label: 'Column { ... }',
    insertText: 'Column(\n    modifier = Modifier.fillMaxSize(),\n    verticalArrangement = Arrangement.spacedBy(8.dp),\n    horizontalAlignment = Alignment.CenterHorizontally\n) {\n    \n}',
    detail: 'Vertical linear layout',
    documentation: 'Composes children in a vertical sequence with configurable alignment and spacing.',
    type: 'composable',
    category: 'compose',
    cursorOffset: -2
  },
  {
    id: 'compose-row',
    label: 'Row { ... }',
    insertText: 'Row(\n    modifier = Modifier.fillMaxWidth(),\n    horizontalArrangement = Arrangement.SpaceBetween,\n    verticalAlignment = Alignment.CenterVertically\n) {\n    \n}',
    detail: 'Horizontal linear layout',
    documentation: 'Composes children in a horizontal row with configurable alignment.',
    type: 'composable',
    category: 'compose',
    cursorOffset: -2
  },
  {
    id: 'compose-text',
    label: 'Text(text = "...")',
    insertText: 'Text(\n    text = "Hello Android",\n    fontSize = 16.sp,\n    fontWeight = FontWeight.SemiBold,\n    color = MaterialTheme.colorScheme.onSurface\n)',
    detail: 'Material 3 Typography View',
    documentation: 'Renders high-quality typography with Material 3 styling and color support.',
    type: 'composable',
    category: 'compose'
  },
  {
    id: 'compose-button',
    label: 'Button(onClick = { ... })',
    insertText: 'Button(\n    onClick = { /* TODO */ },\n    colors = ButtonDefaults.buttonColors()\n) {\n    Text("Confirm")\n}',
    detail: 'Material 3 Primary Button',
    documentation: 'Elevated interactive button component with ripple and click animation feedback.',
    type: 'composable',
    category: 'compose'
  },
  {
    id: 'compose-card',
    label: 'Card(modifier = ...) { ... }',
    insertText: 'Card(\n    modifier = Modifier.fillMaxWidth(),\n    shape = RoundedCornerShape(16.dp),\n    elevation = CardDefaults.cardElevation(defaultElevation = 2.dp)\n) {\n    \n}',
    detail: 'Material 3 Surface Card',
    documentation: 'Surface card container with elevation and rounded corner clipping.',
    type: 'composable',
    category: 'compose',
    cursorOffset: -2
  },
  {
    id: 'compose-lazy-column',
    label: 'LazyColumn { items(...) }',
    insertText: 'LazyColumn(\n    modifier = Modifier.fillMaxSize(),\n    contentPadding = PaddingValues(16.dp),\n    verticalArrangement = Arrangement.spacedBy(12.dp)\n) {\n    items(itemsList) { item ->\n        Text(text = item.name)\n    }\n}',
    detail: 'RecyclerView equivalent in Compose',
    documentation: 'High-performance scrolling list that only composes items currently visible on screen.',
    type: 'composable',
    category: 'compose'
  },
  {
    id: 'compose-toast-show',
    label: 'Toast.makeText(...).show()',
    insertText: 'Toast.makeText(context, "Action completed!", Toast.LENGTH_SHORT).show()',
    detail: 'Android system toast alert',
    documentation: 'Displays a standard quick non-blocking Android system toast message.',
    type: 'method',
    category: 'android'
  },
  {
    id: 'compose-preview-annotation',
    label: '@Preview(showBackground = true)',
    insertText: '@Preview(showBackground = true, showSystemUi = true)\n@Composable\nfun DefaultPreview() {\n    \n}',
    detail: 'Android Studio Live Preview',
    documentation: 'Enables real-time rendering in Android Studio visual design surface.',
    type: 'keyword',
    category: 'compose',
    cursorOffset: -2
  },

  // Kotlin & Java Core Snippets
  {
    id: 'kotlin-data-class',
    label: 'data class Model(...)',
    insertText: 'data class User(\n    val id: String,\n    val name: String,\n    val email: String,\n    val isActive: Boolean = true\n)',
    detail: 'Immutable Data Model',
    documentation: 'Generates equals(), hashCode(), copy(), and toString() automatically.',
    type: 'class',
    category: 'kotlin'
  },
  {
    id: 'kotlin-coroutine-launch',
    label: 'coroutineScope.launch { ... }',
    insertText: 'coroutineScope.launch(Dispatchers.IO) {\n    // asynchronous network or db call\n}',
    detail: 'Kotlin Coroutine Worker',
    documentation: 'Launches a lightweight thread on Dispatchers.IO for background I/O operations.',
    type: 'method',
    category: 'kotlin'
  },
  {
    id: 'kotlin-when-expression',
    label: 'when (state) { ... }',
    insertText: 'when (state) {\n    is Result.Success -> { /* render data */ }\n    is Result.Error -> { /* show error */ }\n    Result.Loading -> { /* show spinner */ }\n}',
    detail: 'Exhaustive pattern matching',
    documentation: 'Type-safe conditional branch expression checking sealed class variants.',
    type: 'keyword',
    category: 'kotlin'
  },
  {
    id: 'java-oncreate-method',
    label: 'protected void onCreate(Bundle savedInstanceState)',
    insertText: '@Override\nprotected void onCreate(Bundle savedInstanceState) {\n    super.onCreate(savedInstanceState);\n    setContentView(R.layout.activity_main);\n}',
    detail: 'Android Activity Lifecycle',
    documentation: 'First initialization callback of an Android Activity.',
    type: 'method',
    category: 'java'
  },
  {
    id: 'android-findviewbyid',
    label: 'findViewById<T>(R.id...)',
    insertText: 'val button = findViewById<Button>(R.id.btnSubmit)',
    detail: 'View hierarchy lookup',
    documentation: 'Resolves an XML view element by its android:id resource tag.',
    type: 'method',
    category: 'android'
  },
  {
    id: 'android-log-d',
    label: 'Log.d(TAG, message)',
    insertText: 'Log.d(TAG, "Process completed successfully: $data")',
    detail: 'Android Logcat Debug Log',
    documentation: 'Outputs a debug log entry to Android Studio Logcat tool window.',
    type: 'method',
    category: 'android'
  }
];

export const getContextualSuggestions = (currentLine: string, languageId: string): CodeSuggestion[] => {
  const trimmed = currentLine.trim().toLowerCase();
  if (!trimmed) {
    // Default contextual items for empty/new line:
    return KOTLIN_JAVA_COMPLETIONS.slice(0, 6);
  }

  // Extract last typed word or dot prefix
  const match = trimmed.match(/([a-zA-Z0-9_@.]+)(?:$)/);
  const query = match ? match[1] : trimmed;

  const filtered = KOTLIN_JAVA_COMPLETIONS.filter(item => {
    const labelMatch = item.label.toLowerCase().includes(query);
    const insertMatch = item.insertText.toLowerCase().includes(query);
    const detailMatch = item.detail.toLowerCase().includes(query);
    return labelMatch || insertMatch || detailMatch;
  });

  return filtered.length > 0 ? filtered : KOTLIN_JAVA_COMPLETIONS.slice(0, 4);
};
