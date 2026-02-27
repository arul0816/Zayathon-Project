import os
import sys
from dotenv import load_dotenv

sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from langgraph.prebuilt import create_react_agent
from langchain_core.messages import HumanMessage
from langchain_groq import ChatGroq

from tools.wikipedia import wikipedia
from tools.scholar import scholar
from tools.arxiv import arxiv
from tools.tavily import tavily

load_dotenv()

llm = ChatGroq(model="meta-llama/llama-4-scout-17b-16e-instruct", temperature=0.2)

# Filter out None tools (tools that failed to initialize)
tools = [tool for tool in [wikipedia, arxiv, scholar, tavily] if tool is not None]

if not tools:
    raise RuntimeError("No research tools available. Please check your configuration.")

# Create the ReAct agent using LangGraph's prebuilt function
# This returns a compiled graph that can be invoked directly
research_agent_graph = create_react_agent(llm, tools)

# Create a wrapper to maintain compatibility with the existing code
class ResearchAgentWrapper:
    def __init__(self, graph):
        self.graph = graph
    
    def run(self, query):
        # Invoke the graph with messages in the correct format
        result = self.graph.invoke({"messages": [HumanMessage(content=query)]})
        # Extract the final message content
        if isinstance(result, dict) and "messages" in result:
            messages = result["messages"]
            if messages:
                last_message = messages[-1]
                if hasattr(last_message, 'content'):
                    return last_message.content
                elif isinstance(last_message, dict) and 'content' in last_message:
                    return last_message['content']
        return str(result)

research_agent = ResearchAgentWrapper(research_agent_graph)

