import React from 'react';

const ErrorPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#f1f1f1] text-[#333] font-sans p-4 md:p-8">
      <div className="max-w-[1000px] mx-auto space-y-4">
        
        {/* Top Message Box */}
        <div className="bg-white p-5 rounded-sm shadow-sm border border-gray-200">
            <h1 className="text-gray-500 text-xl font-light">Whoops, looks like something went wrong.</h1>
        </div>

        {/* Main Error Card */}
        <div className="bg-white border border-gray-300 rounded-sm shadow-sm overflow-hidden">
            {/* Header */}
            <div className="bg-[#e9e9e9] border-b border-gray-300 p-5 flex flex-col md:flex-row items-start md:items-center">
                <div className="bg-[#aaaaaa] text-white font-bold text-sm px-2 py-1 rounded-sm mr-4 mb-2 md:mb-0">
                    1/1
                </div>
                <div>
                    <div className="text-lg text-gray-700 mb-1">
                        <span className="font-bold">ErrorException</span> in <span className="font-bold">JasperPHP.php</span> line 186:
                    </div>
                    <div className="text-2xl md:text-3xl font-normal text-gray-800">
                        exec() has been disabled for security reasons
                    </div>
                </div>
            </div>

            {/* Stack Trace */}
            <div className="p-0 overflow-x-auto bg-white">
                <ol className="list-decimal text-sm font-mono text-gray-600 m-0 p-0">
                    <li className="py-2 px-6 border-b border-gray-100 hover:bg-[#f5f5f5]">
                        in <span className="font-bold text-gray-800">JasperPHP.php</span> line 186
                    </li>
                    <li className="py-2 px-6 border-b border-gray-100 hover:bg-[#f5f5f5]">
                        at <span className="font-bold text-gray-800">HandleExceptions</span>->handleError()
                    </li>
                    <li className="py-2 px-6 border-b border-gray-100 hover:bg-[#f5f5f5]">
                        at <span className="font-bold text-gray-800">exec()</span> in <span className="text-gray-500">JasperPHP.php line 186</span>
                    </li>
                    <li className="py-2 px-6 border-b border-gray-100 hover:bg-[#f5f5f5]">
                        at <span className="font-bold text-gray-800">JasperPHP</span>->execute() in <span className="text-gray-500">ArsipController.php line 1479</span>
                    </li>
                    <li className="py-2 px-6 border-b border-gray-100 hover:bg-[#f5f5f5]">
                        at <span className="font-bold text-gray-800">ArsipController</span>->kartu()
                    </li>
                    <li className="py-2 px-6 border-b border-gray-100 hover:bg-[#f5f5f5]">
                        at <span className="font-bold text-gray-800">call_user_func_array()</span> in <span className="text-gray-500">Controller.php line 55</span>
                    </li>
                    <li className="py-2 px-6 border-b border-gray-100 hover:bg-[#f5f5f5]">
                        at <span className="font-bold text-gray-800">Controller</span>->callAction() in <span className="text-gray-500">ControllerDispatcher.php line 44</span>
                    </li>
                    <li className="py-2 px-6 border-b border-gray-100 hover:bg-[#f5f5f5]">
                        at <span className="font-bold text-gray-800">ControllerDispatcher</span>->dispatch() in <span className="text-gray-500">Route.php line 189</span>
                    </li>
                    <li className="py-2 px-6 border-b border-gray-100 hover:bg-[#f5f5f5]">
                         at <span className="font-bold text-gray-800">Route</span>->runController() in <span className="text-gray-500">Route.php line 144</span>
                    </li>
                    <li className="py-2 px-6 border-b border-gray-100 hover:bg-[#f5f5f5]">
                        at <span className="font-bold text-gray-800">Route</span>->run() in <span className="text-gray-500">Router.php line 653</span>
                    </li>
                    <li className="py-2 px-6 border-b border-gray-100 hover:bg-[#f5f5f5]">
                        at <span className="font-bold text-gray-800">Router</span>->Illuminate\Routing\{'{'}closure{'}'}() in <span className="text-gray-500">Pipeline.php line 53</span>
                    </li>
                    <li className="py-2 px-6 border-b border-gray-100 hover:bg-[#f5f5f5]">
                        at <span className="font-bold text-gray-800">Pipeline</span>->Illuminate\Routing\{'{'}closure{'}'}() in <span className="text-gray-500">SubstituteBindings.php line 41</span>
                    </li>
                    <li className="py-2 px-6 border-b border-gray-100 hover:bg-[#f5f5f5]">
                        at <span className="font-bold text-gray-800">SubstituteBindings</span>->handle() in <span className="text-gray-500">Pipeline.php line 137</span>
                    </li>
                    <li className="py-2 px-6 border-b border-gray-100 hover:bg-[#f5f5f5]">
                        at <span className="font-bold text-gray-800">Pipeline</span>->Illuminate\Pipeline\{'{'}closure{'}'}() in <span className="text-gray-500">Pipeline.php line 33</span>
                    </li>
                    <li className="py-2 px-6 border-b border-gray-100 hover:bg-[#f5f5f5]">
                        at <span className="font-bold text-gray-800">Pipeline</span>->Illuminate\Routing\{'{'}closure{'}'}() in <span className="text-gray-500">VerifyCsrfToken.php line 65</span>
                    </li>
                </ol>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ErrorPage;